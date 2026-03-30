using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Valyutalar_Esases.Queries.GetValyutalar_EsasById;
public sealed class GetValyutalar_EsasesQueryHandler(IValyutalar_EsasRepository repository, IMapper mapper) : IRequestHandler<GetValyutalar_EsasByIdQuery, Result<Valyutalar_EsasDto>>
{
    public async Task<Result<Valyutalar_EsasDto>> Handle(GetValyutalar_EsasByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Valyutalar_EsasDto>.Fail("Not found");
            return Result<Valyutalar_EsasDto>.Ok(mapper.Map<Valyutalar_EsasDto>(item));
        }
        catch (Exception e)
        {
            return Result<Valyutalar_EsasDto>.Fail(e.Message);
        }
    }
}