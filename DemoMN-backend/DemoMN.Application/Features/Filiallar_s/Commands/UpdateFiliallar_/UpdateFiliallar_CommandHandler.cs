using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;

namespace DemoMN.Application.Features.Filiallar_s.Commands.UpdateFiliallar_;
public sealed class UpdateFiliallar_CommandHandler(IFiliallar_Repository repository, IMapper mapper) : IRequestHandler<UpdateFiliallar_Command, Result<UpdateFiliallar_Dto>>
{
    public async Task<Result<UpdateFiliallar_Dto>> Handle(UpdateFiliallar_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateFiliallar_Dto>.Fail("Filiallar_ not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateFiliallar_Dto>(entity);
            return Result<UpdateFiliallar_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateFiliallar_Dto>.Fail(e.Message);
        }
    }
}