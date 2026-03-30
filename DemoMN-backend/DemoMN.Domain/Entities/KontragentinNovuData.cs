namespace DemoMN.Domain.Entities;

public class KontragentinNovuData
{
   private static readonly Guid Fiziki_şəxsId = Guid.Parse("0fd990e6-28e4-4b3f-ada9-d441a33f2d35");
   private static readonly Guid Hüquqi_şəxsin_ayrıca_ayrı_struktur_bölməsiId = Guid.Parse("04822526-afb6-4cbd-a3b8-63d0da359538");
   private static readonly Guid Hüq_şəxs_AR_hüdudları_kənarındaId = Guid.Parse("4c1d1624-a45d-4ba2-a945-97af457bf214");
   private static readonly Guid Fərdi_sahibkarId = Guid.Parse("13d1551a-b9be-4334-9ff2-e819cf166179");
   private static readonly Guid Hüquqi_şəxsId = Guid.Parse("02daa7ff-1d2a-4a86-8777-7e0342c3dd4c");
    public static readonly List<KontragentinNovu> KontragentinNovus =
[
         new(Fiziki_şəxsId,"Fiziki şəxs"), 
         new(Hüquqi_şəxsin_ayrıca_ayrı_struktur_bölməsiId,"Hüquqi şəxsin ayrıca (ayrı) struktur bölməsi"), 
         new(Hüq_şəxs_AR_hüdudları_kənarındaId,"Hüq. şəxs, AR hüdudları kənarında"), 
         new(Fərdi_sahibkarId,"Fərdi sahibkar"), 
         new(Hüquqi_şəxsId,"Hüquqi şəxs"), 
];
}
