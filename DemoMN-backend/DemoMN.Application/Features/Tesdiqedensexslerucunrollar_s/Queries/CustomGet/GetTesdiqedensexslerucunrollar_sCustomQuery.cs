
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;
        
        namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Queries.CustomGet;
        
        public sealed record GetTesdiqedensexslerucunrollar_sCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
