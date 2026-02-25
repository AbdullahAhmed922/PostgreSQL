/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from './employee.entity';
import { Repository } from 'typeorm';

@Injectable()
export class EmployeeService {
    constructor(@InjectRepository(Employee) private employeeRepository: Repository<Employee>) { }

    async create(emplyeeData: Partial<Employee>): Promise<Employee> {
        // Find the lowest available ID (reuse deleted IDs)
        const allEmployees = await this.employeeRepository.find({ order: { id: 'ASC' } });
        let nextId = 1;
        
        for (const emp of allEmployees) {
            if (emp.id === nextId) {
                nextId++;
            } else {
                break;
            }
        }
        
        // Use raw SQL to bypass auto-increment and force the ID
        const connection = this.employeeRepository.manager.connection;
        const result = await connection.query(
            'INSERT INTO employee(id, name, position, department) VALUES($1, $2, $3, $4) RETURNING id, name, position, department',
            [nextId, emplyeeData.name, emplyeeData.position, emplyeeData.department]
        );
        
        return result[0];
    }
    async findAll(): Promise<Employee[]> {
        return this.employeeRepository.find()
    }
    async findone(id: number): Promise<Employee> {
        const employee = await this.employeeRepository.findOneBy({ id })
        if (!employee) {
            throw new NotFoundException(`Employee Not Found with id ${id}`)
        }
        return employee;
    }

    async update(id: number, updatedData: Partial<Employee>): Promise<Employee> {
        const employee = await this.employeeRepository.findOneBy({ id })
        if (!employee) {
            throw new NotFoundException(`Employee Not Found with id ${id}`)
        }
        const updated = Object.assign(employee, updatedData)
        return this.employeeRepository.save(updated);
    }

    async delete(id: number): Promise<{ message: string }> {
        const employee = await this.employeeRepository.delete(id)

        if (employee.affected === 0) {
            throw new NotFoundException(`Employee Not Found with id ${id}`)
        }
        return { message: `Employee with id ${id} has been deleted successfully` }
    }

    async search(filers: { name?: string; position?: string; department?: string }): Promise<Employee[]> {
        const query = this.employeeRepository.createQueryBuilder('employee');

        if (filers.name) {
            query.andWhere('employee.name ILIKE :name', { name: `%${filers.name}%` });
        }

        if (filers.department) {
            query.andWhere('employee.department = :department', { department: filers.department });
        }
        return query.getMany()
    }
}   
