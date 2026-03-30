using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.CreateImzahuququolanSexsler_Esas;
public sealed record CreateImzahuququolanSexsler_EsasCommand(string Nomre, string Kod, string Mesulsexs, MuessiseShexs MuessiseShexs, string Capucunvezifetesviri, string Isadi, string Statcedveliuzrevezife, DateOnly Etibarliliqdovru_Baslama, DateOnly Etibarliliqdovru_Bitme, Guid Muessise_TabelimuessiselerId, Guid Vezifeler_EsasId) : IRequest<Result<CreateImzahuququolanSexsler_EsasDto>>;