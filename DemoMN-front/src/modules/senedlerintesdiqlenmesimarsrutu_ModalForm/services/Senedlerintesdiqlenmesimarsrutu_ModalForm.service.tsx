
import { httpRequest } from '@/services/api/httpsRequest';
import API_CONTROLLER from '@/services/config/api.config';

class Senedlerintesdiqlenmesimarsrutu_ModalFormService {
    private detailUrl = (endpoint = '') => API_CONTROLLER.senedlerintesdiqlenmesimarsrutu_ModalForm(endpoint);

   async get(payload: any, selectedFields: string ) {
    return httpRequest<any>(this.detailUrl('/GetAllCustom'), {
        method: 'POST',
        queryParams: { fields: selectedFields },
        body: JSON.stringify(payload), 
        headers: {
            'Content-Type': 'application/json'
        }
    });
   }

  async getById(id: string | number, selectedFields: string = "") {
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
            headers: { 'Content-Type': 'application/json' }
        });
    }

    async bulkDelete(ids: (string | number)[]) {
        return httpRequest<any>(this.detailUrl('/bulk-delete'), {
            method: 'POST',
            body: JSON.stringify({ ids }),
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

  async bulkCreate(items: any[]) {
        return httpRequest<any>(this.detailUrl('/bulk-create'), {
            method: 'POST',
            body: JSON.stringify({ items }),
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

  async bulkUpdate(items: any[]) {
        return httpRequest<any>(this.detailUrl('/bulk-update'), {
            method: 'POST',
            body: JSON.stringify({ items }),
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }
}

export const senedlerintesdiqlenmesimarsrutu_ModalFormService = new Senedlerintesdiqlenmesimarsrutu_ModalFormService();