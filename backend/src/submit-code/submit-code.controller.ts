import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
  Param,
} from '@nestjs/common';
import { SubmitCodeService } from './submit-code.service';
import { SubmitCodeDto } from './dto/submit-code.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('api')
export class SubmitCodeController {
  constructor(private readonly submitCodeService: SubmitCodeService) {}

  @UseGuards(JwtAuthGuard)
  @Post('submit-code')
  submitCode(@Body() submitCodeDto: SubmitCodeDto, @Request() req) {
    console.log(req.user);
    return this.submitCodeService.submitCode(submitCodeDto, req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('submission/:id')
  getUserSubmission(@Param('id') userCodeId: string, @Request() req) {
    return this.submitCodeService.getUserSubmission(
      parseInt(userCodeId),
      req.user.id,
    );
  }
}
