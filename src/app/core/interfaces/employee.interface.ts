export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  position: string;
  email: string;
  phone: string;
  hireDate: Date;
}

export interface EmployeeViewModel {
  id: number;
  firstName: string;
  lastName: string;
  position: string;
  email: string;
  phone: string;
  hireDate: Date;
}

export interface EmployeeCreateViewModel {
  firstName: string;
  lastName: string;
  position: string;
  email: string;
  phone: string;
  hireDate: Date;
}
