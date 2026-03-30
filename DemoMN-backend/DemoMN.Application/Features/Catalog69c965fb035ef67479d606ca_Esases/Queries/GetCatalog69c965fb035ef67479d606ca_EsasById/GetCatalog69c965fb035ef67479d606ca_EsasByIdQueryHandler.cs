using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.DTOs.Catalog69c965fb035ef67479d606ca_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Queries.GetCatalog69c965fb035ef67479d606ca_EsasById;
public sealed class GetCatalog69c965fb035ef67479d606ca_EsasesQueryHandler(ICatalog69c965fb035ef67479d606ca_EsasRepository repository, IMapper mapper) : IRequestHandler<GetCatalog69c965fb035ef67479d606ca_EsasByIdQuery, Result<Catalog69c965fb035ef67479d606ca_EsasDto>>
{
    public async Task<Result<Catalog69c965fb035ef67479d606ca_EsasDto>> Handle(GetCatalog69c965fb035ef67479d606ca_EsasByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Catalog69c965fb035ef67479d606ca_EsasDto>.Fail("Not found");
            return Result<Catalog69c965fb035ef67479d606ca_EsasDto>.Ok(mapper.Map<Catalog69c965fb035ef67479d606ca_EsasDto>(item));
        }
        catch (Exception e)
        {
            return Result<Catalog69c965fb035ef67479d606ca_EsasDto>.Fail(e.Message);
        }
    }
}