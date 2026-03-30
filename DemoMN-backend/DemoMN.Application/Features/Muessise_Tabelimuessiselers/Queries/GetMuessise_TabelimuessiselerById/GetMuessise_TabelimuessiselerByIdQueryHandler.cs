using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.GetMuessise_TabelimuessiselerById;
public sealed class GetMuessise_TabelimuessiselersQueryHandler(IMuessise_TabelimuessiselerRepository repository, IMapper mapper) : IRequestHandler<GetMuessise_TabelimuessiselerByIdQuery, Result<Muessise_TabelimuessiselerDto>>
{
    public async Task<Result<Muessise_TabelimuessiselerDto>> Handle(GetMuessise_TabelimuessiselerByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Muessise_TabelimuessiselerDto>.Fail("Not found");
            return Result<Muessise_TabelimuessiselerDto>.Ok(mapper.Map<Muessise_TabelimuessiselerDto>(item));
        }
        catch (Exception e)
        {
            return Result<Muessise_TabelimuessiselerDto>.Fail(e.Message);
        }
    }
}