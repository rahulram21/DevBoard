

export function checkAuthUserId(request){
    if(!request?.authenticatedUser || !request?.authenticatedUser?.id){
        return undefined;
    }
    return request?.authenticatedUser?.id;
}