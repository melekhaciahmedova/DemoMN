using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.UpdateMuessise_Tabelimuessiseler;
public sealed class UpdateMuessise_TabelimuessiselerCommandHandler(IMuessise_TabelimuessiselerRepository repository, IMapper mapper) : IRequestHandler<UpdateMuessise_TabelimuessiselerCommand, Result<UpdateMuessise_TabelimuessiselerDto>>
{
    public async Task<Result<UpdateMuessise_TabelimuessiselerDto>> Handle(UpdateMuessise_TabelimuessiselerCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateMuessise_TabelimuessiselerDto>.Fail("Muessise_Tabelimuessiseler not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateMuessise_TabelimuessiselerDto>(entity);
            return Result<UpdateMuessise_TabelimuessiselerDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateMuessise_TabelimuessiselerDto>.Fail(e.Message);
        }
    }
}