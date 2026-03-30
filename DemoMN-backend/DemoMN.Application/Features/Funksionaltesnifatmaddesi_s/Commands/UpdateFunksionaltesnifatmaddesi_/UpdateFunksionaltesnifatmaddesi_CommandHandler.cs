using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.UpdateFunksionaltesnifatmaddesi_;
public sealed class UpdateFunksionaltesnifatmaddesi_CommandHandler(IFunksionaltesnifatmaddesi_Repository repository, IMapper mapper) : IRequestHandler<UpdateFunksionaltesnifatmaddesi_Command, Result<UpdateFunksionaltesnifatmaddesi_Dto>>
{
    public async Task<Result<UpdateFunksionaltesnifatmaddesi_Dto>> Handle(UpdateFunksionaltesnifatmaddesi_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateFunksionaltesnifatmaddesi_Dto>.Fail("Funksionaltesnifatmaddesi_ not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateFunksionaltesnifatmaddesi_Dto>(entity);
            return Result<UpdateFunksionaltesnifatmaddesi_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateFunksionaltesnifatmaddesi_Dto>.Fail(e.Message);
        }
    }
}