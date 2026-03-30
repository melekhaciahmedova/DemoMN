using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Valyutalar_Esases.Commands.UpdateValyutalar_Esas;
public sealed record UpdateValyutalar_EsasCommand(Guid Id, string Valyutaninadi, string Reqemsalkod, string Simvolkodu, bool Eliledaxiledilir, bool Internetdenyuklenir, bool Basqavalyutaninmezennesiilebaglidir, bool Dusturuzrehesablanir, decimal Elaveedilmismebleg, string Bir, string Bes, string Iki, string Bir_, string Iki_, string Bes_, string TextBox, string TextBox1, decimal Mebleginsozleyazilmamisali_Mebleg, string Mebleginsozleyazilmamisali_Mebleginyazilisi, Guid CinsId, Guid KesrDereceSayiId) : IRequest<Result<UpdateValyutalar_EsasDto>>;