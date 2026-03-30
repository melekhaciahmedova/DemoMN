using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.DeleteTesdiqedensexslerucunrollar_;
public sealed class DeleteTesdiqedensexslerucunrollar_CommandHandler(ITesdiqedensexslerucunrollar_Repository repository) : IRequestHandler<DeleteTesdiqedensexslerucunrollar_Command, Result<DeleteTesdiqedensexslerucunrollar_Dto>>
{
    public async Task<Result<DeleteTesdiqedensexslerucunrollar_Dto>> Handle(DeleteTesdiqedensexslerucunrollar_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteTesdiqedensexslerucunrollar_Dto>.Fail("Tesdiqedensexslerucunrollar_ not found");
            return Result<DeleteTesdiqedensexslerucunrollar_Dto>.Ok(new DeleteTesdiqedensexslerucunrollar_Dto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteTesdiqedensexslerucunrollar_Dto>.Fail(e.Message);
        }
    }
}