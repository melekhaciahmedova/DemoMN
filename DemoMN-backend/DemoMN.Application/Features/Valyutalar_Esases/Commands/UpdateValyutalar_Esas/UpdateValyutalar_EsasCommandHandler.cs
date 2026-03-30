using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;

namespace DemoMN.Application.Features.Valyutalar_Esases.Commands.UpdateValyutalar_Esas;
public sealed class UpdateValyutalar_EsasCommandHandler(IValyutalar_EsasRepository repository, IMapper mapper) : IRequestHandler<UpdateValyutalar_EsasCommand, Result<UpdateValyutalar_EsasDto>>
{
    public async Task<Result<UpdateValyutalar_EsasDto>> Handle(UpdateValyutalar_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateValyutalar_EsasDto>.Fail("Valyutalar_Esas not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateValyutalar_EsasDto>(entity);
            return Result<UpdateValyutalar_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateValyutalar_EsasDto>.Fail(e.Message);
        }
    }
}