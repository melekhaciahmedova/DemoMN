namespace DemoMN.Domain.Entities;

public class DovrilikData
{
   private static readonly Guid AyId = Guid.Parse("1067a01f-7120-4dd3-ba5e-46199fb6c0be");
   private static readonly Guid RübId = Guid.Parse("e4caf0fe-4aa8-400a-adcd-6d5cb509359d");
   private static readonly Guid İlId = Guid.Parse("607b6c7b-8bb9-40ef-a896-99b244f6f161");
    public static readonly List<Dovrilik> Dovriliks =
[
         new(AyId,"Ay"), 
         new(RübId,"Rüb"), 
         new(İlId,"İl"), 
];
}
