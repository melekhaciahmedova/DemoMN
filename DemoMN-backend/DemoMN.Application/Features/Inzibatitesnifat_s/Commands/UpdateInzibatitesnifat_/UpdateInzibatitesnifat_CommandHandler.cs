using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.UpdateInzibatitesnifat_;
public sealed class UpdateInzibatitesnifat_CommandHandler(IInzibatitesnifat_Repository repository, IMapper mapper) : IRequestHandler<UpdateInzibatitesnifat_Command, Result<UpdateInzibatitesnifat_Dto>>
{
    public async Task<Result<UpdateInzibatitesnifat_Dto>> Handle(UpdateInzibatitesnifat_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateInzibatitesnifat_Dto>.Fail("Inzibatitesnifat_ not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateInzibatitesnifat_Dto>(entity);
            return Result<UpdateInzibatitesnifat_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateInzibatitesnifat_Dto>.Fail(e.Message);
        }
    }
}