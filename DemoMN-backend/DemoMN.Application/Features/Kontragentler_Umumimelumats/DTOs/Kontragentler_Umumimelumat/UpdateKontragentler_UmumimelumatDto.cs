using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat
{
    public class UpdateKontragentler_UmumimelumatDto
    {
        public Guid Id { get; set; }
        public string? Kodu { get; set; }
        public DateOnly? Qeydiyyattarixi { get; set; }
        public string? Qishuqadi { get; set; }
        public DateOnly? Tevelludu { get; set; }
        public string? Esasmenecer { get; set; }
        public string? Seher { get; set; }
        public string? VOEN { get; set; }
        public string? ASK { get; set; }
        public string? MTUTuzrekod { get; set; }
        public bool? Techizatci { get; set; }
        public bool? Musteri { get; set; }
        public bool? Sairmunasibetler { get; set; }
        public bool? Rabiteprovayderi { get; set; }
        public bool? EDVteqdimedir { get; set; }
        public Guid KontragentinNovuId { get; set; }
        public Guid CinsId { get; set; }
    }
}