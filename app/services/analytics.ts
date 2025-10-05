interface AnalyticsEvent {
  event: string;
  properties?: Record<string, any>;
  timestamp: string;
}

class Analytics {
  private events: AnalyticsEvent[] = [];

  track(event: string, properties?: Record<string, any>) {
    const analyticsEvent: AnalyticsEvent = {
      event,
      properties,
      timestamp: new Date().toISOString(),
    };

    this.events.push(analyticsEvent);

    // In production, you would send this to your analytics service
    console.log("Analytics Event:", analyticsEvent);

    // Example: Send to Google Analytics, Mixpanel, etc.
    // this.sendToAnalyticsService(analyticsEvent);
  }

  trackPageView(page: string) {
    this.track("page_view", { page });
  }

  trackAudioUpload(fileSize: number, fileType: string) {
    this.track("audio_upload", { fileSize, fileType });
  }

  trackProcessing(mode: string, duration: number, success: boolean) {
    this.track("audio_processing", { mode, duration, success });
  }

  trackDownload(mode: string) {
    this.track("result_download", { mode });
  }

  getEvents() {
    return this.events;
  }

  clearEvents() {
    this.events = [];
  }
}

export const analytics = new Analytics();
