using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler
{
    public class BulkCreateMuessise_TabelimuessiselerDto
    {
        public string Tabelimuessiselerinadi { get; set; }
        public string VOEN { get; set; }
        public string Kodu { get; set; }
        public string Ardicilliq { get; set; }
        public string Serh { get; set; }
        public Guid Muessise_UmumimelumatId { get; set; }
    }
}