window.SEARCH_INDEX = [
    {
        "title": "Appendix A",
        "file": "Appendix-A.html",
        "headings": [],
        "body": "Pre-Installation Checklist"
    },
    {
        "title": "Appendix B",
        "file": "Appendix-B.html",
        "headings": [],
        "body": "Customizing SRS"
    },
    {
        "title": "Customizing SRS",
        "file": "Customizing-SRS.html",
        "headings": [],
        "body": "1. Changing Server Ports By default, the RxCheck SRS service runs on ports 8080 (HTTP) and 8443 (HTTPS). If necessary, different ports can be configured in the server.xml file located in c:\\rxcheck\\rxcheck-srs-hce-4.0-b<build number>\\conf folder. For the HTTP port, modify the following XML element, changing port 8080 to the desired port. <Connector port=\"8080\" protocol=\"HTTP/1.1\" connectionTimeout=\"20000\" redirectPort=\"8443\" /> For the HTTPS port, modify the following XML elements, changing port 8443 to the desired port. <Connector port=\"8080\" protocol=\"HTTP/1.1\" connectionTimeout=\"20000\" redirectPort=\"8443\" /> <Connector SSLEnabled=\"true\" clientAuth=\"false\" keystoreFile=\"conf/keystore.jks\" keystorePass=\"rxchecksrs\" maxThreads=\"150\" port=\"8443\" protocol=\"HTTP/1.1\" scheme=\"https\" secure=\"true\" sslProtocol=\"TLS\"/> <Connector port=\"8009\" protocol=\"AJP/1.3\" redirectPort=\"8443\" /> 2. Changing Server Certificate A default self-signed certificate is included in the package for the SSL/TLS transport layer. It must be replaced by either a new self-signed certificate or a certificate purchased from a CA in the production environment. Create a self-signed certificate: C:\\>keytool -genkey -keyalg RSA -alias selfsigned -keystore keystore.jks -storepass rxchecksrs -validity 720 -keysize 2048 Copy the keystore.jks file to the c:\\rxcheck\\rxcheck-srs-hce-4.0-b<build number>\\conf folder 3. Separate Instances for Outbound and Inbound Services If desired, separate Outbound and Inbound SRS instances can be installed on the same server or on separate servers by following Steps 1 through 6. This may be required by local network security policies or to achieve higher throughput. Based on the type of service you are installing, delete the other .war file from the following folder: c:\\rxcheck\\rxcheck-srs-hce-4.0-b<build number>\\webapps folder. 4. Increasing JVM Memory By default, the Java process heap size is set to a minimum of 3072 MB and a maximum of 6144 MB. Increase these values for the production environment. Memory parameters can be changed in the setenv.bat (Windows) or setenv.sh (Linux) file located in the bin folder. On Windows Server, you may need to uninstall and reinstall the service for the changes to take effect. 5. Uninstalling RxCheck SRS To uninstall the SRS service, run the following command: Windows: c:\\rxcheck\\rxcheck-srs-hce-4.0-b<build number>\\bin>service.bat uninstall \"RxCheckSRS_4.0b<build number>\" Example:"
    },
    {
        "title": "Installation Procedure",
        "file": "Installation-Procedure.html",
        "headings": [],
        "body": "The steps listed below are intended to provide HCE technical staff with general guidance that serves to augment the information contained in the PMIX SSP documentation. Please note that implementation may vary depending on each HCE’s computer system. The RxCheck Technical Team is available to provide technical assistance as needed."
    },
    {
        "title": "Introduction",
        "file": "Introduction.html",
        "headings": [],
        "body": "Overview Specifications RxCheck / SRS Connection"
    },
    {
        "title": "Overview",
        "file": "Overview.html",
        "headings": [],
        "body": "The PMIX service provides state PMP systems with the capability to retrieve interstate prescription drug history and display it to their in-state end users (requestors) to assist in the identification of potential abuse and diversion. The service can provide the requested drug history as a direct response to a request containing person identifiers. Multiple concurrent requests can be issued by an HCE system to provide prescription drug histories from as many states as needed."
    },
    {
        "title": "Pre-Installation Checklist",
        "file": "Pre-Installation-Checklist.html",
        "headings": [],
        "body": "The following architecture diagram and pre-installation checklist table will orient the deployment team by identifying important system information prior to the software installation and configuration. Figure 3: Typical RxCheck Integration Architecture Overview ID Description Value 1. SRS Outbound Host Base URL Address http://_____:8080/rxoutbound/service/pmix2 1.1 Domain Name: 1.2 IP Address: 2. RxCheck Hub Service Host URL Address https://uat.rxcheck.org:18803/RxCheck/hub 2.1 Domain Name: uat.rxcheck.org 2.2 IP Address: 40.71.234.80 Table 1: Pre-Installation Checklist (UAT) ID Description Value 1. SRS Outbound Host Base URL Address http://_____:8080/rxoutbound/service/pmix2 1.1 Domain Name: 1.2 IP Address: 2. RxCheck Hub Service Host URL Address https://prod.rxcheck.org:18803/rxcheck/hub 2.1 Domain Name: prod.rxcheck.org 2.2 IP Address: 52.227.138.130 Table 2: Pre-Installation Checklist (PROD)"
    },
    {
        "title": "Revision History",
        "file": "Revision-History.html",
        "headings": [],
        "body": "Version Date Description Prepared By 3.2.1 Dec 2025 SRS 3.2.1 installation and setup guide Tetra Ventures 4.0 Dec 2026 Updated for RxCheck SRS 4.0 Tetra Ventures"
    },
    {
        "title": "RxCheck / SRS Connection",
        "file": "RxCheck-SRS-Connection.html",
        "headings": [],
        "body": "The PMIX service interface utilizes standards-based web services to facilitate communication through hubs to the endpoint systems. The following diagram shows an HCE system connecting to the PMIX RxCheck Hub via the PMIX State Routing Service (SRS). The PMIX SRS enables HCEs to “offload” PMIX functionality such as PMIX- compliant service hosting, request/response message validation, role-based site authorization, full message routing, and message translation. Figure 2: PMIX RxCheck/SRS Architecture Detail The web service interfaces are protected by a combination of Transport Layer Security (TLS), which provides transport-level encryption and service authentication, and message-level encryption, which ensures message privacy and integrity. The PMIX SRS handles all X.509 certificate-based message encryption/decryption involved in communicating over the PMIX secure web service interface."
    },
    {
        "title": "Specifications",
        "file": "Specifications.html",
        "headings": [],
        "body": "PMIX ARCHITECTURE The Prescription Drug Monitoring Program Training and Technical Assistance Center (PDMP TTAC) and other stakeholders have undertaken the development of a consensus-based, national PMIX Architecture to enable the interstate sharing of PMP data. The use of open consensus standards promotes interoperability. The National Information Exchange Model (NIEM) and the Global Reference Architecture (GRA) are foundational standards of the PMIX Architecture. The PMIX architecture requires: Common NIEM exchange data and metadata; Hub connections; and End-to-end security (including encryption key management). The architecture will result in a shared infrastructure to support certificate/key management capabilities and essential directory services, specifically the PMIX Directory Service. The PMIX Directory, also known as the PMIX PKI Server, provides X.509 certificate management and public key exchange as well as PMP contact and service requirement information. Figure 1: PMIX Overview"
    },
    {
        "title": "Step 1: Download Package and Prepare the Pre-Installation Checklist",
        "file": "Step-1-Download-Package-and-Prepare-the-Pre-Installation-Checklist.html",
        "headings": [],
        "body": "Download the following files from http://builds.rxcheck.org/SRS/v4.0/public_final/hce/ Windows: rxcheck-srs-hce- 4.0-b<build number>.zip Linux: rxcheck-srs-hce- 4.0-b<build number>-linux.zip Download and install the latest JDK 25 release from Eclipse Adoptium (Linux only; the Windows package includes a bundled Java runtime in its jre folder) https://adoptium.net/ Add the following environment variables to the account profile: export JAVA_HOME=/opt/jdk-25.0.4.1+1 export PATH=$JAVA_HOME/bin:$PATH Fill out the pre-installation checklist provided in Appendix A"
    },
    {
        "title": "Step 2: Network Preparation",
        "file": "Step-2-Network-Preparation.html",
        "headings": [],
        "body": "Configure and validate network connectivity between the State Routing Service and the two endpoint systems: “External” – RxCheck Central Hub “Internal” – HCE System The following steps, which are based on a typical configuration process, reflect general network configuration guidance and may need to be tailored to apply to specific environments. Network Access Enable the SRS to access the RxCheck Hub Provide the PMIX RxCheck Administrator with the SRS external IP address so they can configure the RxCheck Hub network firewall Configure the networking components: Add the necessary network address translation (NAT) Add the routing rules needed to route outbound traffic If necessary, add any outbound firewall rules If the external IP address is “virtual”, ensure any added routing provisions are implemented Domain Name Resolution RxCheck Hub Identify the domain name and network address Ensure the SRS can resolve the domain name to the IP address"
    },
    {
        "title": "Step 3: Security",
        "file": "Step-3-Security.html",
        "headings": [],
        "body": "The following outline provides instructions (Windows Server) to help acquire and install the X.509 certificate for the PMIX SRS: Generate a custom self-signed SSL/TLS certificate (if necessary) Open a Microsoft PowerShell window in Administrator mode Create the certificate in the local machine certificate store using the following command, then export the PFX and CER (DER format) versions of the certificate for use in the installer Create a self-signed certificate PS > New-SelfSignedCertificate -Subject \"CN=_SITEID_\" -KeyLength 2048 -NotBefore (Get-Date) -NotAfter (Get-Date).AddMonths(36) -CertStoreLocation \"cert:\\LocalMachine\\My\" Note: Copy the certificate thumbprint; it is required in the following steps. Export the private key of the certificate in PFX format PS > $mypwd = ConvertTo-SecureString -String \"password\" -Force -AsPlainText PS > Get-ChildItem -Path cert:\\localMachine\\my\\[CERTIFICATE-THUMBPRINT] | Export-PfxCertificate -FilePath e:\\temp\\_SITEID_.pfx -Password $mypwd Export the public key of the certificate in DER format PS > Get-ChildItem -Path cert:\\localMachine\\my\\[CERTIFICATE-THUMBPRINT] | Export-Certificate -Type CERT -FilePath \"e:\\temp\\_SITEID_.cer\" Note: You can also create a self-signed certificate using the OpenSSL tool."
    },
    {
        "title": "Step 4: Install Application",
        "file": "Step-4-Install-Application.html",
        "headings": [],
        "body": "INSTALL RXCHECK SRS PACKAGE Unzip rxcheck-srs-hce- 4.0-b<build number>.zip file to a folder. Windows: Linux: $ unzip rxcheck-srs-hce-4.0-b<build number>-linux.zip Open a command prompt and change to the “bin” folder Windows: c:\\> cd c:\\rxcheck\\rxcheck-srs-hce-4.0-b<build number>\\bin Linux: $ cd /home/rxcheck/rxcheck-srs-hce-4.0-b<build number>/bin $ chmod +x *.sh Install RxCheck SRS 4.0 as a Windows service by running the command below (Windows only). Windows: c:\\rxcheck\\rxcheck-srs-hce-4.0-b<build number>\\bin>service.bat install \"RxCheckSRS_4.0b<build number>\" CONFIGURE RXCHECK SRS Change to the “conf” folder Windows: c:\\> cd c:\\rxcheck\\rxcheck-srs-hce-4.0-b<build number>\\conf Linux: $ cd /home/rxcheck/rxcheck-srs-hce-4.0-b<build number>-linux/conf Rename the application.yml.template.XXX file to application.yml Edit application.yml using an editor such as Notepad++ or vi, and replace the variables with the values listed in the table below. Variable Name Description _APIKEY_ API Key provided by RxCheck _SITEID_ Site ID provided by RxCheck _FULLPATH_KEYSTORE_FILE_ Full path to PFX certificate file containing the private key created in Step 3 _KEYPASSWORD_ Password for the key entry (entered in Step 3) _STOREPASSWORD_ Password for the keystore (defaults to the key password entered in Step 3)"
    },
    {
        "title": "Step 5: Complete SRS Configuration on the RxCheck Console",
        "file": "Step-5-Complete-SRS-Configuration-on-the-RxCheck-Console.html",
        "headings": [],
        "body": "Log in to the RxCheck Console using the credentials provided. Set up SRS outbound sender endpoint security Set the username and password to secure the endpoints. Leave the fields blank if HTTP Basic Authentication is not required. Field Name Description Default Value Outbound Username HTTP Basic Access Authentication Username Outbound Password HTTP Basic Access Authentication Password Upload the SRS public key to the RxCheck Console PKI database Upload the public key. The certificate must be in DER-encoded binary X.509 (.cer) format. Click the “Save” button on the Site Configurations page."
    },
    {
        "title": "Step 6: Start RxCheck SRS 4.0",
        "file": "Step-6-Start-RxCheck-SRS-4-0.html",
        "headings": [],
        "body": "Open Windows Services Manager. To open Windows Services, Run services.msc to open the Services Manager. Here you will be able to start, stop, disable, delay Windows Services. (Windows Only) Find the service “ RxCheckSRS_4.0b<build number> ” and change the Startup Type to “Automatic” (Windows only). Right-click the service name and select “Start” (Windows only). Run startup.sh from the bin folder to start the SRS process (Linux only). Open the following service URL in a browser to verify that the service is running: http://localhost:8080/rxoutbound/service/pmix2?wsdl Note: Replace localhost with the machine name or DNS name associated with the SRS server."
    },
    {
        "title": "Step 7: Conduct Simulator Testing",
        "file": "Step-7-Conduct-Simulator-Testing.html",
        "headings": [],
        "body": "Perform a simulator test in which the HCE sends a message to the simulator with state code “GG”, and verify that the simulator responds with a message."
    },
    {
        "title": "Step 8: Integration Testing",
        "file": "Step-8-Integration-Testing.html",
        "headings": [],
        "body": "Perform integration testing with an exchange partner; the request flows from the HCE application to the SRS (Option 1) or the Custom Proxy (Option 2), to the RxCheck Hub, and on to the disclosing-state PDMP application (note: the response follows the same path in reverse)."
    }
];
