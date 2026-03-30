
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;
        
        namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Queries.CustomGet;
        
        public sealed record GetFunksionaltesnifatmaddesi_sCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
