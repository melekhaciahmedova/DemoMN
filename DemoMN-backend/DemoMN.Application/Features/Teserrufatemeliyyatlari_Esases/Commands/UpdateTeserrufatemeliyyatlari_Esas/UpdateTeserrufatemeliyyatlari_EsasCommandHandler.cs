using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.UpdateTeserrufatemeliyyatlari_Esas;
public sealed class UpdateTeserrufatemeliyyatlari_EsasCommandHandler(ITeserrufatemeliyyatlari_EsasRepository repository, IMapper mapper) : IRequestHandler<UpdateTeserrufatemeliyyatlari_EsasCommand, Result<UpdateTeserrufatemeliyyatlari_EsasDto>>
{
    public async Task<Result<UpdateTeserrufatemeliyyatlari_EsasDto>> Handle(UpdateTeserrufatemeliyyatlari_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateTeserrufatemeliyyatlari_EsasDto>.Fail("Teserrufatemeliyyatlari_Esas not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateTeserrufatemeliyyatlari_EsasDto>(entity);
            return Result<UpdateTeserrufatemeliyyatlari_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateTeserrufatemeliyyatlari_EsasDto>.Fail(e.Message);
        }
    }
}