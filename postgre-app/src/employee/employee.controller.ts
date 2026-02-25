import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { Employee } from './employee.entity';
import { SupabaseAuthGuard } from 'src/auth/supabase-auth/supabase-auth.guard';

@Controller('employee')
export class EmployeeController {
    constructor(private readonly employeeService: EmployeeService) {}

    @UseGuards(SupabaseAuthGuard)
    @Post()
    async createEmployee(@Body() body: Partial<Employee>): Promise<Employee>{
        return this.employeeService.create(body);
    }
    @UseGuards(SupabaseAuthGuard)
    @Get()
    async findAll(): Promise<Employee[]>{
        return this.employeeService.findAll()
    }
    @Get('search')
    async searchEmployees(@Query('name') name?:string,
    @Query('department') department?:string): Promise<Employee[]>{
        return this.employeeService.search({name,department})
    }
    @Get(':id')           
    async findOne(@Param('id') id: number): Promise<Employee>{
        return this.employeeService.findone(id)
    }
    @Put(':id')
    async updatedEmployee(
        @Param('id') id:number,
        @Body() body:Partial<Employee>
    ):Promise<Employee>{
        return this.employeeService.update(id,body)
    }

    @Delete(':id')
    async deleteEmployee(@Param('id') id:number):Promise <{message:string}>{
        return this.employeeService.delete(id);
    }
        
}
