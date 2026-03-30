using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Queries.GetImzahuququolanSexsler_EsasById;
public sealed class GetImzahuququolanSexsler_EsasesQueryHandler(IImzahuququolanSexsler_EsasRepository repository, IMapper mapper) : IRequestHandler<GetImzahuququolanSexsler_EsasByIdQuery, Result<ImzahuququolanSexsler_EsasDto>>
{
    public async Task<Result<ImzahuququolanSexsler_EsasDto>> Handle(GetImzahuququolanSexsler_EsasByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<ImzahuququolanSexsler_EsasDto>.Fail("Not found");
            return Result<ImzahuququolanSexsler_EsasDto>.Ok(mapper.Map<ImzahuququolanSexsler_EsasDto>(item));
        }
        catch (Exception e)
        {
            return Result<ImzahuququolanSexsler_EsasDto>.Fail(e.Message);
        }
    }
}