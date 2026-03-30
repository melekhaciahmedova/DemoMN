using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.GetTeserrufatemeliyyatlari_EsasById;
public sealed class GetTeserrufatemeliyyatlari_EsasesQueryHandler(ITeserrufatemeliyyatlari_EsasRepository repository, IMapper mapper) : IRequestHandler<GetTeserrufatemeliyyatlari_EsasByIdQuery, Result<Teserrufatemeliyyatlari_EsasDto>>
{
    public async Task<Result<Teserrufatemeliyyatlari_EsasDto>> Handle(GetTeserrufatemeliyyatlari_EsasByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Teserrufatemeliyyatlari_EsasDto>.Fail("Not found");
            return Result<Teserrufatemeliyyatlari_EsasDto>.Ok(mapper.Map<Teserrufatemeliyyatlari_EsasDto>(item));
        }
        catch (Exception e)
        {
            return Result<Teserrufatemeliyyatlari_EsasDto>.Fail(e.Message);
        }
    }
}