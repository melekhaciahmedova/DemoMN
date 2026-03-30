namespace DemoMN.Domain.Entities;

public class TeskilatiHuquqiFormalarData
{
   private static readonly Guid Kommersiya_təşkilatıId = Guid.Parse("7ffe5d71-d00b-4882-b46a-f0039fc2a317");
   private static readonly Guid Qeyri_kommersiya_təşkilatıId = Guid.Parse("748dfbe4-377b-4d21-a229-2cc46bacd777");
   private static readonly Guid Publik_hüquqi_şəxsId = Guid.Parse("fc7f1b5a-b769-46a1-bdb3-d993b08ec90d");
   private static readonly Guid Dini_qurumId = Guid.Parse("ec0e4ff3-06f7-430c-b9ab-fa33b9e3200c");
   private static readonly Guid İdarəetmə_qanunuId = Guid.Parse("ac9acec7-c13a-4504-890d-c7ec6dc8f326");
    public static readonly List<TeskilatiHuquqiFormalar> TeskilatiHuquqiFormalars =
[
         new(Kommersiya_təşkilatıId,"Kommersiya təşkilatı"), 
         new(Qeyri_kommersiya_təşkilatıId,"Qeyri-kommersiya təşkilatı"), 
         new(Publik_hüquqi_şəxsId,"Publik hüquqi şəxs"), 
         new(Dini_qurumId,"Dini qurum"), 
         new(İdarəetmə_qanunuId,"İdarəetmə qanunu"), 
];
}
