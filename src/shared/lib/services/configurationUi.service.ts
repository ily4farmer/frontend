export class ConfigurationUiService {
  private static environment = () => {
    const BACKEND_DOMAIN = '/api';

    return {
      BACKEND_DOMAIN,
    };
  };

  public static getConfig() {
    return this.environment();
  }
}
