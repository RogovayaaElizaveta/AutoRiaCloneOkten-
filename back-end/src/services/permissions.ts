export function getDefaultPermissions(role: string): string[] {
  switch (role) {
    case 'BUYER':
      return ['VIEW_CARS'];
    case 'SELLER':
      return ['CREATE_CAR', 'EDIT_CAR'];
    case 'MANAGER':
      return ['MANAGE_USERS', 'MODERATE_CARS'];
    case 'ADMIN':
      return ['CREATE_CAR', 'EDIT_CAR', 'MANAGE_USERS', 'MODERATE_CARS', 'VIEW_STATS'];
    default:
      return [];
  }
}
