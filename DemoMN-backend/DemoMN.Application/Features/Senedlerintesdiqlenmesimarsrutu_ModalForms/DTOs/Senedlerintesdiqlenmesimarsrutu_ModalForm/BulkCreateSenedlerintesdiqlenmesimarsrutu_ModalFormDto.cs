using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm
{
    public class BulkCreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto
    {
        public string? Kod { get; set; }
        public string? Adi { get; set; }
        public string? Ustbolme { get; set; }
        public string? Senedinnovu { get; set; }
        public Guid Muessise_TabelimuessiselerId { get; set; }
    }
}