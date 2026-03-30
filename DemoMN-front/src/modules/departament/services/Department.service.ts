import { httpRequest } from '@/services/api/httpsRequest';
import API_CONTROLLER from '@/services/config/api.config';

class DepartmentService {
    private detailUrl = (endpoint = '') => API_CONTROLLER.department(endpoint);
    private table = (endpoint = '') => API_CONTROLLER.table(endpoint);

    async get(payload: any, selectedFields: string) {
        return httpRequest<any>(this.detailUrl('/GetAllCustom'), {
            method: 'POST',
            queryParams: { fields: selectedFields },
            body: JSON.stringify(payload),
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    async getById(id: string | number, selectedFields: string = '') {
        return httpRequest<any>(this.detailUrl(`/get-by-id/${id}`), {
            method: 'GET',
        });
    }

    async create(data: any) {
        return httpRequest<any>(this.detailUrl('/create'), {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    async update(id: string | number, data: any) {
        return httpRequest<any>(this.detailUrl('/update'), {
            method: 'PUT',
            body: JSON.stringify({ ...data, id: id }),
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    async delete(id: string | number) {
        return httpRequest<any>(this.detailUrl('/delete'), {
            method: 'DELETE',
            body: JSON.stringify({ id: id }),
            headers: { 'Content-Type': 'application/json' },
        });
    }
    async getTable(tableName: string, payload: any, selectedFields: string) {
        return httpRequest<any>(this.table(`${tableName}/GetAllCustom`), {
            method: 'POST',
            queryParams: { fields: selectedFields },
            body: JSON.stringify(payload),
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    async postTable(tableName: string, tableData: any) {
        return httpRequest<any>(this.table(`${tableName}/create`), {
            method: 'POST',
            body: JSON.stringify(tableData),
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }
}

export const departmentService = new DepartmentService();
