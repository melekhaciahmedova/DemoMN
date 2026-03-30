using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Commands.UpdateBankhesablari_Esas;
public sealed class UpdateBankhesablari_EsasCommandHandler(IBankhesablari_EsasRepository repository, IMapper mapper) : IRequestHandler<UpdateBankhesablari_EsasCommand, Result<UpdateBankhesablari_EsasDto>>
{
    public async Task<Result<UpdateBankhesablari_EsasDto>> Handle(UpdateBankhesablari_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateBankhesablari_EsasDto>.Fail("Bankhesablari_Esas not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateBankhesablari_EsasDto>(entity);
            return Result<UpdateBankhesablari_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateBankhesablari_EsasDto>.Fail(e.Message);
        }
    }
}