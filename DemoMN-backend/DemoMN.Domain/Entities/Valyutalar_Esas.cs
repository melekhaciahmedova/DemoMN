using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Valyutalar_Esas : BaseEntity
{
    public Valyutalar_Esas()
    {
    }

    public string? Valyutaninadi { get; set; }
    public string? Reqemsalkod { get; set; }
    public string? Simvolkodu { get; set; }
    public bool? Eliledaxiledilir { get; set; }
    public bool? Internetdenyuklenir { get; set; }
    public bool? Basqavalyutaninmezennesiilebaglidir { get; set; }
    public bool? Dusturuzrehesablanir { get; set; }
    public decimal? Elaveedilmismebleg { get; set; }
    public string? Bir { get; set; }
    public string? Bes { get; set; }
    public string? Iki { get; set; }
    public string? Bir_ { get; set; }
    public string? Iki_ { get; set; }
    public string? Bes_ { get; set; }
    public string? TextBox { get; set; }
    public string? TextBox1 { get; set; }
    public decimal? Mebleginsozleyazilmamisali_Mebleg { get; set; }
    public string? Mebleginsozleyazilmamisali_Mebleginyazilisi { get; set; }

    public Valyutalar_Esas(string? valyutaninadi, string? reqemsalkod, string? simvolkodu, bool? eliledaxiledilir, bool? internetdenyuklenir, bool? basqavalyutaninmezennesiilebaglidir, bool? dusturuzrehesablanir, decimal? elaveedilmismebleg, string? bir, string? bes, string? iki, string? bir_, string? iki_, string? bes_, string? textBox, string? textBox1, decimal? mebleginsozleyazilmamisali_Mebleg, string? mebleginsozleyazilmamisali_Mebleginyazilisi)
    {
        Valyutaninadi = valyutaninadi;
        Reqemsalkod = reqemsalkod;
        Simvolkodu = simvolkodu;
        Eliledaxiledilir = eliledaxiledilir;
        Internetdenyuklenir = internetdenyuklenir;
        Basqavalyutaninmezennesiilebaglidir = basqavalyutaninmezennesiilebaglidir;
        Dusturuzrehesablanir = dusturuzrehesablanir;
        Elaveedilmismebleg = elaveedilmismebleg;
        Bir = bir;
        Bes = bes;
        Iki = iki;
        Bir_ = bir_;
        Iki_ = iki_;
        Bes_ = bes_;
        TextBox = textBox;
        TextBox1 = textBox1;
        Mebleginsozleyazilmamisali_Mebleg = mebleginsozleyazilmamisali_Mebleg;
        Mebleginsozleyazilmamisali_Mebleginyazilisi = mebleginsozleyazilmamisali_Mebleginyazilisi;
    }

    public Guid? CinsId { get; set; }
    public Cins? Cins { get; set; }
    public Guid? KesrDereceSayiId { get; set; }
    public KesrDereceSayi? KesrDereceSayi { get; set; }
    public ICollection<Valyutamezenneleri> Valyutamezenneleris { get; set; } = new List<Valyutamezenneleri>();
}