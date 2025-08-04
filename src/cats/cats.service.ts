import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cat } from './entities/cat.entity';
import { CreateCatDto } from './dto/create-cat.dto';

@Injectable()
export class CatsService {
  constructor(
    @InjectRepository(Cat)
    private readonly catRepository: Repository<Cat>,
  ) {}

  findAll(): Promise<Cat[]> {
    return this.catRepository.find();
  }

  async findOne(id: number): Promise<Cat> {
    const cat = await this.catRepository.findOneBy({ id });
    if (!cat) throw new NotFoundException(`Cat with ID ${id} not found`);
    return cat;
  }

  create(dto: CreateCatDto): Promise<Cat> {
    const newCat = this.catRepository.create(dto); // สร้าง object
    return this.catRepository.save(newCat); // บันทึกเข้า DB
  }

  async remove(id: number): Promise<Cat> {
    const cat = await this.findOne(id);
    return this.catRepository.remove(cat);
  }
}
