using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;

namespace DemoMN.Application.Features.Filiallar_s.Commands.DeleteFiliallar_;
public sealed class DeleteFiliallar_CommandHandler(IFiliallar_Repository repository) : IRequestHandler<DeleteFiliallar_Command, Result<DeleteFiliallar_Dto>>
{
    public async Task<Result<DeleteFiliallar_Dto>> Handle(DeleteFiliallar_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteFiliallar_Dto>.Fail("Filiallar_ not found");
            return Result<DeleteFiliallar_Dto>.Ok(new DeleteFiliallar_Dto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteFiliallar_Dto>.Fail(e.Message);
        }
    }
}