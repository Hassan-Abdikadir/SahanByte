import { Controller, Get, NotFoundException, Param } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { Public } from "../../common/decorators/public.decorator";
import { ServicesService } from "./services.service";

@ApiTags("Services")
@Controller("services")
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Public()
  @Get()
  findAll() {
    return this.servicesService.findAllPublished();
  }

  @Public()
  @Get(":slug")
  async findOne(@Param("slug") slug: string) {
    const service = await this.servicesService.findBySlug(slug);
    if (!service) {
      throw new NotFoundException(`Service "${slug}" not found`);
    }
    return service;
  }
}
