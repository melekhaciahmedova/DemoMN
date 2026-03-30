
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.MesuliyyetRolus.DTOs.MesuliyyetRolu;
        
        namespace DemoMN.Application.Features.MesuliyyetRolus.Queries.CustomGet;
        
        public sealed record GetMesuliyyetRolusCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
