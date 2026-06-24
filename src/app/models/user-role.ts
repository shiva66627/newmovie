export enum Role{ADMIN=0,MEMBER=1}

export interface IUserRole {
    roleId: number;
    roleName: Role;
}