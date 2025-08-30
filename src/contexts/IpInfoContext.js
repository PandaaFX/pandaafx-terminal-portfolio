import React, { createContext, useState, useContext, useEffect } from "react";

export const IpInfoContext = createContext(null);

export const IpInfoProvider = ({ children }) => {
  const [ipInfo, setIpInfo] = useState(null);
  const [browserInfo, setBrowserInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getBrowserInfo = () => {
      const userAgent = navigator.userAgent;
      let browserName = "Unknown Browser";
      let browserVersion = "";
      let osName = "Unknown OS";

      if (userAgent.indexOf("Firefox") > -1) {
        browserName = "Mozilla Firefox";
        browserVersion = userAgent.match(/Firefox\/([0-9.]+)/)[1];
      } else if (
        userAgent.indexOf("Edge") > -1 ||
        userAgent.indexOf("Edg") > -1
      ) {
        browserName = "Microsoft Edge";
        browserVersion = userAgent.match(/Edge?\/([0-9.]+)/)?.[1] || "";
      } else if (userAgent.indexOf("Chrome") > -1) {
        browserName = "Google Chrome";
        browserVersion = userAgent.match(/Chrome\/([0-9.]+)/)[1];
      } else if (userAgent.indexOf("Safari") > -1) {
        browserName = "Apple Safari";
        browserVersion = userAgent.match(/Safari\/([0-9.]+)/)[1];
      } else if (
        userAgent.indexOf("Opera") > -1 ||
        userAgent.indexOf("OPR") > -1
      ) {
        browserName = "Opera";
        browserVersion =
          userAgent.match(/Opera\/([0-9.]+)/)?.[1] ||
          userAgent.match(/OPR\/([0-9.]+)/)?.[1] ||
          "";
      } else if (userAgent.indexOf("Trident") > -1) {
        browserName = "Internet Explorer";
        browserVersion = userAgent.match(/rv:([0-9.]+)/)[1];
      }

      if (userAgent.indexOf("Windows") > -1) {
        osName = "Windows";
        if (userAgent.indexOf("Windows NT 10.0") > -1) osName = "Windows 10";
        else if (userAgent.indexOf("Windows NT 6.3") > -1)
          osName = "Windows 8.1";
        else if (userAgent.indexOf("Windows NT 6.2") > -1) osName = "Windows 8";
        else if (userAgent.indexOf("Windows NT 6.1") > -1) osName = "Windows 7";
      } else if (userAgent.indexOf("Mac") > -1) {
        osName = "macOS";
      } else if (userAgent.indexOf("Android") > -1) {
        osName = "Android";
      } else if (
        userAgent.indexOf("iOS") > -1 ||
        userAgent.indexOf("iPhone") > -1 ||
        userAgent.indexOf("iPad") > -1
      ) {
        osName = "iOS";
      } else if (userAgent.indexOf("Linux") > -1) {
        osName = "Linux";
      }

      return {
        browserName,
        browserVersion,
        osName,
        userAgent:
          navigator.userAgent.substring(0, 80) +
          (navigator.userAgent.length > 80 ? "..." : ""),
      };
    };

    const browser = getBrowserInfo();
    setBrowserInfo(browser);

    setIsLoading(true);
    fetch("https://api.ipify.org?format=json")
      .then((response) => response.json())
      .then(async (ipData) => {
        return fetch(`https://ipwho.is/${ipData.ip}`)
          .then((response) => {
            if (!response.ok) {
              throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
          })
          .then((locationData) => {
            if (locationData.success) {
              const fullIpInfo = {
                ip: locationData.ip,
                country: locationData.country,
                countryCode: locationData.country_code,
                regionName: locationData.region,
                city: locationData.city,
                isp: locationData.connection?.isp || "Unknown",
                latitude: locationData.latitude,
                longitude: locationData.longitude,
                timezone: locationData.timezone?.id || "Unknown",
                flag: locationData.flag?.emoji || "",
                status: "success",
              };
              setIpInfo(fullIpInfo);
            } else {
              throw new Error("API returned unsuccessful status");
            }
          });
      })
      .catch((err) => {
        console.error("Error fetching IP data:", err);
        setError(err.message);

        fetch("https://api.ipify.org?format=json")
          .then((response) => response.json())
          .then((ipData) => {
            if (ipData?.ip) {
              setIpInfo({
                ip: ipData.ip,
                status: "error",
              });
            }
          })
          .catch(() => {});
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <IpInfoContext.Provider value={{ ipInfo, browserInfo, isLoading, error }}>
      {children}
    </IpInfoContext.Provider>
  );
};

export const useIpInfo = () => useContext(IpInfoContext);
