using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;

namespace DemoMN.Application.Features.Fond_s.Commands.DeleteFond_;
public sealed class DeleteFond_CommandHandler(IFond_Repository repository) : IRequestHandler<DeleteFond_Command, Result<DeleteFond_Dto>>
{
    public async Task<Result<DeleteFond_Dto>> Handle(DeleteFond_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteFond_Dto>.Fail("Fond_ not found");
            return Result<DeleteFond_Dto>.Ok(new DeleteFond_Dto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteFond_Dto>.Fail(e.Message);
        }
    }
}