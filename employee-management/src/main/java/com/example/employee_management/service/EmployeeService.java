package com.example.employee_management.service;

import com.example.employee_management.entity.Employee;
import com.example.employee_management.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }
    public List<Employee>  getAllEmployees()
    {
        return employeeRepository.findAll();
    }
    public Employee getEmployeeById(Long id)
    {
        return employeeRepository.findById(id)
                .orElseThrow(()->new RuntimeException("Employee not found with id: "+id));
    }
    public Employee createEmployee(Employee employee)
    {
        return employeeRepository.save(employee);
    }
    public Employee updateEmployee(Long id, Employee employeeDetails)
    {
        Employee employee = getEmployeeById(id);
        employee.setFirstName(employeeDetails.getFirstName());
        employee.setLastName(employeeDetails.getLastName());
        employee.setEmail(employeeDetails.getEmail());
        employee.setDepartment(employeeDetails.getDepartment());
        employee.setSalary(employeeDetails.getSalary());
        return employeeRepository.save(employee);
    }
    public void deleteEmployee(Long id)
    {
        Employee employee = getEmployeeById(id);
        employeeRepository.delete(employee);
    }

}
