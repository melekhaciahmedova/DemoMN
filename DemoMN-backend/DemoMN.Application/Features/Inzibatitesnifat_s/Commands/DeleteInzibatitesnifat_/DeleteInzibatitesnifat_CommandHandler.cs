using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.DeleteInzibatitesnifat_;
public sealed class DeleteInzibatitesnifat_CommandHandler(IInzibatitesnifat_Repository repository) : IRequestHandler<DeleteInzibatitesnifat_Command, Result<DeleteInzibatitesnifat_Dto>>
{
    public async Task<Result<DeleteInzibatitesnifat_Dto>> Handle(DeleteInzibatitesnifat_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteInzibatitesnifat_Dto>.Fail("Inzibatitesnifat_ not found");
            return Result<DeleteInzibatitesnifat_Dto>.Ok(new DeleteInzibatitesnifat_Dto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteInzibatitesnifat_Dto>.Fail(e.Message);
        }
    }
}