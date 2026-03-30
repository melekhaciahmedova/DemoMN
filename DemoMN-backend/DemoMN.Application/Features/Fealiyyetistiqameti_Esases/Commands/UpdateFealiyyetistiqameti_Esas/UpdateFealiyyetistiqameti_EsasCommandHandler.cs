using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.UpdateFealiyyetistiqameti_Esas;
public sealed class UpdateFealiyyetistiqameti_EsasCommandHandler(IFealiyyetistiqameti_EsasRepository repository, IMapper mapper) : IRequestHandler<UpdateFealiyyetistiqameti_EsasCommand, Result<UpdateFealiyyetistiqameti_EsasDto>>
{
    public async Task<Result<UpdateFealiyyetistiqameti_EsasDto>> Handle(UpdateFealiyyetistiqameti_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateFealiyyetistiqameti_EsasDto>.Fail("Fealiyyetistiqameti_Esas not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateFealiyyetistiqameti_EsasDto>(entity);
            return Result<UpdateFealiyyetistiqameti_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateFealiyyetistiqameti_EsasDto>.Fail(e.Message);
        }
    }
}