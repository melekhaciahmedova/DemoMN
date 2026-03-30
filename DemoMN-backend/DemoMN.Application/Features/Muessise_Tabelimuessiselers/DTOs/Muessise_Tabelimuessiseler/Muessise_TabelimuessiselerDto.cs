using DemoMN.Domain.Entities;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler
{
    public class Muessise_TabelimuessiselerDto
    {
        public Guid Id { get; set; }
        public string Tabelimuessiselerinadi { get; set; }
        public string VOEN { get; set; }
        public string Kodu { get; set; }
        public string Ardicilliq { get; set; }
        public string Serh { get; set; }
        public ICollection<Kassalar_EsasDto>? Kassalar_Esases { get; set; }
        public Guid Muessise_UmumimelumatId { get; set; }
        public ICollection<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>? Senedlerintesdiqlenmesimarsrutu_ModalForms { get; set; }
        public ICollection<Bankhesablari_EsasDto>? Bankhesablari_Esases { get; set; }
        public ICollection<ImzahuququolanSexsler_EsasDto>? ImzahuququolanSexsler_Esases { get; set; }
    }
}