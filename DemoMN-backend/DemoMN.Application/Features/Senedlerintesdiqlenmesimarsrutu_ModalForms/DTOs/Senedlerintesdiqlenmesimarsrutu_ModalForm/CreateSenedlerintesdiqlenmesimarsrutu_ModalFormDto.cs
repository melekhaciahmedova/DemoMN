using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm
{
    public class CreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto
    {
        public Guid Id { get; set; }
        public string? Kod { get; set; }
        public string? Adi { get; set; }
        public string? Ustbolme { get; set; }
        public string? Senedinnovu { get; set; }
    }
}