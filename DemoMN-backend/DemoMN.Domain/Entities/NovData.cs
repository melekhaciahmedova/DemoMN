namespace DemoMN.Domain.Entities;

public class NovData
{
   private static readonly Guid Baş_müəssisəId = Guid.Parse("f072bb93-d35a-4480-81f8-81bcf4781e08");
   private static readonly Guid Müstəqil_şöbəId = Guid.Parse("3cb0975d-fbce-48de-8b70-81fcafd10f9f");
   private static readonly Guid Fərdi_sahibkarId = Guid.Parse("a4d47f32-952e-4cda-bd88-2adc6e1bf5bf");
   private static readonly Guid Hüquqi_şəxsId = Guid.Parse("7edf8f4a-b6c1-4f7d-b778-4018882544ca");
    public static readonly List<Nov> Novs =
[
         new(Baş_müəssisəId,"Baş müəssisə"), 
         new(Müstəqil_şöbəId,"Müstəqil şöbə"), 
         new(Fərdi_sahibkarId,"Fərdi sahibkar"), 
         new(Hüquqi_şəxsId,"Hüquqi şəxs"), 
];
}
