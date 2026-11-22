import { ConfigurationUiService } from './configurationUi.service';

export class StandService {
  public static getApiPrefix() {
    return ConfigurationUiService.getConfig().BACKEND_DOMAIN;
  }
}
