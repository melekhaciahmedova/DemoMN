using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.UpdateTeserrufatemeliyyatlari_Esas;
public sealed record UpdateTeserrufatemeliyyatlari_EsasCommand(Guid Id, string Adi, string Tamadi, string Teserrufatemeliyyatlari, bool Istifadeet_Budcelesmede, bool Istifadeet_Beynelxalqucotda, bool Istifadeet_Secimucun, bool Istifadeet_Senedlerreyestrinde, bool Istifadeet_Girismehdudiyyetleriucun, Guid Tesnifatkodununkateqoriyasi_Id, Guid MelumatMenbeyiId, Guid MedaxilId, Guid MexaricId) : IRequest<Result<UpdateTeserrufatemeliyyatlari_EsasDto>>;