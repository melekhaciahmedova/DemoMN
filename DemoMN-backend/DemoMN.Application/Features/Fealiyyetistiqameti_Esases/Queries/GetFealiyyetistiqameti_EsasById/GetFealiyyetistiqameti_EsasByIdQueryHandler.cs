using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Queries.GetFealiyyetistiqameti_EsasById;
public sealed class GetFealiyyetistiqameti_EsasesQueryHandler(IFealiyyetistiqameti_EsasRepository repository, IMapper mapper) : IRequestHandler<GetFealiyyetistiqameti_EsasByIdQuery, Result<Fealiyyetistiqameti_EsasDto>>
{
    public async Task<Result<Fealiyyetistiqameti_EsasDto>> Handle(GetFealiyyetistiqameti_EsasByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Fealiyyetistiqameti_EsasDto>.Fail("Not found");
            return Result<Fealiyyetistiqameti_EsasDto>.Ok(mapper.Map<Fealiyyetistiqameti_EsasDto>(item));
        }
        catch (Exception e)
        {
            return Result<Fealiyyetistiqameti_EsasDto>.Fail(e.Message);
        }
    }
}