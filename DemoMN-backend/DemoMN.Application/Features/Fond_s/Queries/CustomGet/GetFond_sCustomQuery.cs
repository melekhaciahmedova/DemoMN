
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Fond_s.DTOs.Fond_;
        
        namespace DemoMN.Application.Features.Fond_s.Queries.CustomGet;
        
        public sealed record GetFond_sCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
