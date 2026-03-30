using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Kontragentler_Umumimelumat : BaseEntity
{
    public Kontragentler_Umumimelumat()
    {
    }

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

    public Kontragentler_Umumimelumat(string? kodu, DateOnly? qeydiyyattarixi, string? qishuqadi, DateOnly? tevelludu, string? esasmenecer, string? seher, string? vOEN, string? aSK, string? mTUTuzrekod, bool? techizatci, bool? musteri, bool? sairmunasibetler, bool? rabiteprovayderi, bool? eDVteqdimedir)
    {
        Kodu = kodu;
        Qeydiyyattarixi = qeydiyyattarixi;
        Qishuqadi = qishuqadi;
        Tevelludu = tevelludu;
        Esasmenecer = esasmenecer;
        Seher = seher;
        VOEN = vOEN;
        ASK = aSK;
        MTUTuzrekod = mTUTuzrekod;
        Techizatci = techizatci;
        Musteri = musteri;
        Sairmunasibetler = sairmunasibetler;
        Rabiteprovayderi = rabiteprovayderi;
        EDVteqdimedir = eDVteqdimedir;
    }

    public Guid? KontragentinNovuId { get; set; }
    public KontragentinNovu? KontragentinNovu { get; set; }
    public Guid? CinsId { get; set; }
    public Cins? Cins { get; set; }
}