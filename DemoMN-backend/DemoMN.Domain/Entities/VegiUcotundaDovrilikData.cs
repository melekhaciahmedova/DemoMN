namespace DemoMN.Domain.Entities;

public class VegiUcotundaDovrilikData
{
   private static readonly Guid AyId = Guid.Parse("adef37d7-30c5-46bc-acdc-6ee183c019e7");
   private static readonly Guid RübId = Guid.Parse("e39e663b-9bc8-4591-b857-396d04f37c45");
    public static readonly List<VegiUcotundaDovrilik> VegiUcotundaDovriliks =
[
         new(AyId,"Ay"), 
         new(RübId,"Rüb"), 
];
}
