# DeepInfra

Use DeepInfra's low-cost open models (Llama, Qwen, DeepSeek...) as the AI provider of Gladys Assistant.

## Installation

1. In Gladys, open **Integrations**, then the external integrations store.
2. Search for **DeepInfra** and click **Install**.
3. Wait for the container to start: the integration shows up in the list.

## Configuration

1. Create an API key on [deepinfra.com](https://deepinfra.com) (dashboard, **API keys**).
2. Open the **Configuration** tab of the integration and paste it in **API key**.
3. Optionally change the **chat model** (it must support tool calling), the **fast model** used to route intents, and the **temperature**.
4. Save, then select DeepInfra as the AI provider in the Gladys AI settings.

## Usage

Once selected, every AI request of Gladys (chat, intent router, scene creation, weekly digest) goes to DeepInfra. Calls are billed by DeepInfra. The provider sees your chat messages and the device states needed to answer.

This integration has no devices, scene triggers, scene actions or dashboard widgets: it is an AI provider only.

## Help

A question or a problem? Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an issue on the [GitHub repository](https://github.com/gboulvin/gladys-deepinfra/issues).
