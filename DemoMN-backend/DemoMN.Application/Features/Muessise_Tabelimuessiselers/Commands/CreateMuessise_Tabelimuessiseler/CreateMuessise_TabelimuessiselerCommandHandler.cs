using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.CreateMuessise_Tabelimuessiseler;
public sealed class CreateMuessise_TabelimuessiselerCommandHandler(IMuessise_TabelimuessiselerRepository repository, IMapper mapper) : IRequestHandler<CreateMuessise_TabelimuessiselerCommand, Result<CreateMuessise_TabelimuessiselerDto>>
{
    public async Task<Result<CreateMuessise_TabelimuessiselerDto>> Handle(CreateMuessise_TabelimuessiselerCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Muessise_Tabelimuessiseler>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateMuessise_TabelimuessiselerDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateMuessise_TabelimuessiselerDto>(entity);
            return Result<CreateMuessise_TabelimuessiselerDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateMuessise_TabelimuessiselerDto>.Fail(e.Message);
        }
    }
}