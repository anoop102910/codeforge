import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ProblemsService } from './problems.service';
import { CreateProblemDto } from './dto/create-problem.dto';
import { UpdateProblemDto } from './dto/update-problem.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('api/problems')
export class ProblemsController {
  constructor(private readonly problemsService: ProblemsService) {}

  @Get()
  getProblems() {
    return this.problemsService.getProblems();
  }

  @Get(':slug')
  getProblem(@Param('slug') slug: string) {
    return this.problemsService.getProblem(slug);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  createProblem(@Body() createProblemDto: CreateProblemDto) {
    return this.problemsService.createProblem(createProblemDto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  updateProblem(
    @Param('id') id: string,
    @Body() updateProblemDto: UpdateProblemDto,
  ) {
    return this.problemsService.updateProblem(+id, updateProblemDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  deleteProblem(@Param('id') id: string) {
    return this.problemsService.deleteProblem(+id);
  }
}
