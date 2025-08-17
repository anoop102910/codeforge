import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateProblemDto } from './dto/create-problem.dto';
import { UpdateProblemDto } from './dto/update-problem.dto';
import { S3Service } from '../s3.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProblemsService {
  constructor(
    private prisma: PrismaService,
    private s3: S3Service,
  ) {}

  async getProblems(options?: {
    pagination: {
      pageSize?: number;
      pageNumber?: number;
    };
    filters?: {
      title?: string;
      difficulty?: string[];
      status?: string[];
      tagIds?: number[];
    };
    sort?: {
      field: keyof Prisma.ProblemOrderByWithRelationInput;
      order: Prisma.SortOrder;
    };
  }) {
    const { pagination = {}, filters, sort } = options || {};
    const { pageSize, pageNumber } = pagination;

    const where: Prisma.ProblemWhereInput = {};

    if (filters?.title) {
      where.title = { contains: filters.title, mode: 'insensitive' };
    }
    if (filters?.difficulty && filters.difficulty.length > 0) {
      where.difficulty = { in: filters.difficulty };
    }
    if (filters?.status && filters.status.length > 0) {
      where.status = { in: filters.status };
    }
    if (filters?.tagIds && filters.tagIds.length > 0) {
      where.tags = { some: { id: { in: filters.tagIds } } };
    }
    const skip = ((pageNumber ?? 1) - 1) * (pageSize ?? 10);
    const take = pageSize ?? 10;
    const orderBy: Prisma.ProblemOrderByWithRelationInput = sort
      ? { [sort.field]: sort.order }
      : { id: 'asc' };

    const [data, total] = await Promise.all([
      this.prisma.problem.findMany({
        where,
        include: { tags: true },
        skip,
        take,
        orderBy,
      }),
      this.prisma.problem.count({ where }),
    ]);

    return {
      data,
      total,
    };
  }

  async getProblem(slug: string) {
    return {
      data: await this.prisma.problem.findUnique({
        where: { slug },
        include: { tags: true },
      }),
    };
  }

  async createProblem(createProblemDto: CreateProblemDto) {
    const { all_test_cases, ...rest } = createProblemDto;
    const s3Key = `test-cases/${Date.now()}-${createProblemDto.slug}`;
    await this.s3.uploadFile(s3Key, Buffer.from(all_test_cases));
    const problem = await this.prisma.problem.create({
      data: { ...rest },
    });
    return problem;
  }

  async updateProblem(id: number, updateProblemDto: UpdateProblemDto) {
    const { all_test_cases, ...rest } = updateProblemDto;
    if (all_test_cases) {
      const s3Key = `test-cases/${Date.now()}-${updateProblemDto.slug}`;
      await this.s3.uploadFile(s3Key, Buffer.from(all_test_cases));
      return this.prisma.problem.update({
        where: { id },
        data: { ...rest },
      });
    }
    return this.prisma.problem.update({ where: { id }, data: rest });
  }

  async deleteProblem(id: number) {
    return this.prisma.problem.delete({ where: { id } });
  }
}
