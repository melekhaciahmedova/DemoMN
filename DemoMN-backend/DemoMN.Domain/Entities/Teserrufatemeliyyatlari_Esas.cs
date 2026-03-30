using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Teserrufatemeliyyatlari_Esas : BaseEntity
{
    public Teserrufatemeliyyatlari_Esas()
    {
    }

    public string? Adi { get; set; }
    public string? Tamadi { get; set; }
    public string? Teserrufatemeliyyatlari { get; set; }
    public bool? Istifadeet_Budcelesmede { get; set; }
    public bool? Istifadeet_Beynelxalqucotda { get; set; }
    public bool? Istifadeet_Secimucun { get; set; }
    public bool? Istifadeet_Senedlerreyestrinde { get; set; }
    public bool? Istifadeet_Girismehdudiyyetleriucun { get; set; }

    public Teserrufatemeliyyatlari_Esas(string? adi, string? tamadi, string? teserrufatemeliyyatlari, bool? istifadeet_Budcelesmede, bool? istifadeet_Beynelxalqucotda, bool? istifadeet_Secimucun, bool? istifadeet_Senedlerreyestrinde, bool? istifadeet_Girismehdudiyyetleriucun)
    {
        Adi = adi;
        Tamadi = tamadi;
        Teserrufatemeliyyatlari = teserrufatemeliyyatlari;
        Istifadeet_Budcelesmede = istifadeet_Budcelesmede;
        Istifadeet_Beynelxalqucotda = istifadeet_Beynelxalqucotda;
        Istifadeet_Secimucun = istifadeet_Secimucun;
        Istifadeet_Senedlerreyestrinde = istifadeet_Senedlerreyestrinde;
        Istifadeet_Girismehdudiyyetleriucun = istifadeet_Girismehdudiyyetleriucun;
    }

    public Guid? Tesnifatkodununkateqoriyasi_Id { get; set; }
    public Tesnifatkodununkateqoriyasi_? Tesnifatkodununkateqoriyasi_ { get; set; }
    public Guid? MelumatMenbeyiId { get; set; }
    public MelumatMenbeyi? MelumatMenbeyi { get; set; }
    public Guid? MedaxilId { get; set; }
    public Medaxil? Medaxil { get; set; }
    public Guid? MexaricId { get; set; }
    public Mexaric? Mexaric { get; set; }
}