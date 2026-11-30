// Copyright (c) 2026 Pigsty
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Dictionary } from "./catalog";

// English source strings double as dictionary keys. Keep those keys stable and
// supply the branded display values here, including the fallback language.
export const brandedEnglish: Dictionary = {
  "SILO": "IBASE SILO",
  "SILO Console": "IBASE SILO Console",
  "SILO Blog": "IBASE SILO Blog",
  "Read SILO release notes, security advisories, and project updates.":
    "Read IBASE SILO release notes, security advisories, and project updates.",
  "Read this update on the SILO Blog.":
    "Read this update on the IBASE SILO Blog.",
  "SILO does not yet maintain a native video catalog. These links open upstream MinIO compatibility material.":
    "IBASE SILO does not yet maintain a native video catalog. These links open upstream MinIO compatibility material.",
  "Visit SILO Documentation": "Visit IBASE SILO Documentation",
  "Visit SILO Blog": "Visit IBASE SILO Blog",
  "MinIO® is a registered trademark of {minioInc}; SILO incorporates {minioSource}.":
    "MinIO® is a registered trademark of {minioInc}; IBASE SILO incorporates {minioSource}.",
  "SILO is maintained by {pgsty}, without MinIO affiliation, endorsement, or sponsorship.":
    "IBASE SILO is maintained by {pgsty}, without MinIO affiliation, endorsement, or sponsorship.",
  "SILO website": "IBASE SILO website",
  "Visit the SILO website": "Visit the IBASE SILO website",
  "© 2026 Ruohang Feng / PGSTY and the SILO contributors.":
    "© 2026 Ruohang Feng / PGSTY and the IBASE SILO contributors.",
  "SILO version": "IBASE SILO version",
  "SILO VERSION": "IBASE SILO VERSION",
  "SILO primitives": "IBASE SILO primitives",
  "Server, client and Console are all AGPLv3. SILO's documentation is CC BY 4.0 — {licensing}.":
    "Server, client and Console are all AGPLv3. IBASE SILO's documentation is CC BY 4.0 — {licensing}.",
  "The built-in policy will be restored to the SILO default definition.":
    "The built-in policy will be restored to the IBASE SILO default definition.",
  "Configure KES or KMS on the SILO server to manage encryption keys in Console.":
    "Configure KES or KMS on the IBASE SILO server to manage encryption keys in Console.",
  "Configure Prometheus to collect SILO metrics, then set the URL for your deployment and restart the corresponding service.":
    "Configure Prometheus to collect IBASE SILO metrics, then set the URL for your deployment and restart the corresponding service.",
  "Console embedded in SILO": "Console embedded in IBASE SILO",
  "{compliance} lock protects Objects from write operations by all users, including the SILO root user.":
    "{compliance} lock protects Objects from write operations by all users, including the IBASE SILO root user.",
  "A group can have one attached IAM policy, where all users with membership in that group inherit that policy. Groups support more simplified management of user permissions on the SILO Tenant.":
    "A group can have one attached IAM policy, where all users with membership in that group inherit that policy. Groups support more simplified management of user permissions on the IBASE SILO Tenant.",
  "Configuration cannot be edited in this module as OpenID environment variables are set for this SILO instance.":
    "Configuration cannot be edited in this module as OpenID environment variables are set for this IBASE SILO instance.",
  "Configuration cannot be disabled / enabled in this module as OpenID environment variables are set for this SILO instance.":
    "Configuration cannot be disabled / enabled in this module as OpenID environment variables are set for this IBASE SILO instance.",
  "Configuration cannot be edited in this module as LDAP environment variables are set for this SILO instance.":
    "Configuration cannot be edited in this module as LDAP environment variables are set for this IBASE SILO instance.",
  "Configuration cannot be disabled / enabled in this module as LDAP environment variables are set for this SILO instance.":
    "Configuration cannot be disabled / enabled in this module as LDAP environment variables are set for this IBASE SILO instance.",
  "SILO supports using an Active Directory or LDAP (AD/LDAP) service for external management of user identities. Configuring an external IDentity Provider (IDP) enables Single-Sign On (SSO) workflows, where applications authenticate against the external IDP before accessing SILO.":
    "IBASE SILO supports using an Active Directory or LDAP (AD/LDAP) service for external management of user identities. Configuring an external IDentity Provider (IDP) enables Single-Sign On (SSO) workflows, where applications authenticate against the external IDP before accessing IBASE SILO.",
  "SILO queries the configured Active Directory / LDAP server to verify the credentials specified by the application and optionally return a list of groups in which the user has membership. SILO supports two modes (Lookup-Bind Mode and Username-Bind Mode) for performing these queries":
    "IBASE SILO queries the configured Active Directory / LDAP server to verify the credentials specified by the application and optionally return a list of groups in which the user has membership. IBASE SILO supports two modes (Lookup-Bind Mode and Username-Bind Mode) for performing these queries",
  "SILO recommends using Lookup-Bind mode as the preferred method for verifying AD/LDAP credentials. Username-Bind mode is a legacy method retained for backwards compatibility only.":
    "IBASE SILO recommends using Lookup-Bind mode as the preferred method for verifying AD/LDAP credentials. Username-Bind mode is a legacy method retained for backwards compatibility only.",
  "SILO supports using an OpenID Connect (OIDC) compatible IDentity Provider (IDP) such as Okta, KeyCloak, Dex, Google, or Facebook for external management of user identities.":
    "IBASE SILO supports using an OpenID Connect (OIDC) compatible IDentity Provider (IDP) such as Okta, KeyCloak, Dex, Google, or Facebook for external management of user identities.",
  "Configuring an external IDP enables Single-Sign On workflows, where applications authenticate against the external IDP before accessing SILO.":
    "Configuring an external IDP enables Single-Sign On workflows, where applications authenticate against the external IDP before accessing IBASE SILO.",
  "Claim from which SILO will read the policy or role to use":
    "Claim from which IBASE SILO will read the policy or role to use",
  "Create a new cryptographic key in the Key Management Service server connected to SILO.":
    "Create a new cryptographic key in the Key Management Service server connected to IBASE SILO.",
  "SILO bucket notifications allow administrators to send notifications to supported external services on certain object or bucket events. SILO supports bucket and object-level S3 events similar to the Amazon S3 Event Notifications.":
    "IBASE SILO bucket notifications allow administrators to send notifications to supported external services on certain object or bucket events. IBASE SILO supports bucket and object-level S3 events similar to the Amazon S3 Event Notifications.",
  "Access Keys support programmatic access by applications. You cannot use a Access Key to log into the SILO Console.":
    "Access Keys support programmatic access by applications. You cannot use a Access Key to log into the IBASE SILO Console.",
  "A SILO user consists of a unique access key (username) and corresponding secret key (password). Clients must authenticate their identity by specifying both a valid access key (username) and the corresponding secret key (password) of an existing SILO user.":
    "An IBASE SILO user consists of a unique access key (username) and corresponding secret key (password). Clients must authenticate their identity by specifying both a valid access key (username) and the corresponding secret key (password) of an existing IBASE SILO user.",
  "SILO uses Policy-Based Access Control (PBAC) to define the authorized actions and resources to which an authenticated user has access. Each policy describes one or more actions and conditions that outline the permissions of a user or group of users.":
    "IBASE SILO uses Policy-Based Access Control (PBAC) to define the authorized actions and resources to which an authenticated user has access. Each policy describes one or more actions and conditions that outline the permissions of a user or group of users.",
  "SILO PBAC is built for compatibility with AWS IAM policy syntax, structure, and behavior.":
    "IBASE SILO PBAC is built for compatibility with AWS IAM policy syntax, structure, and behavior.",
  "Each user can access only those resources and operations which are explicitly granted by the built-in role. SILO denies access to any other resource or action by default.":
    "Each user can access only those resources and operations which are explicitly granted by the built-in role. IBASE SILO denies access to any other resource or action by default.",
  "SILO supports keeping multiple “versions” of an object in a single bucket. SILO versioning protects from unintended overwrites and deletions while providing support for “undoing” a write operation.":
    "IBASE SILO supports keeping multiple “versions” of an object in a single bucket. IBASE SILO versioning protects from unintended overwrites and deletions while providing support for “undoing” a write operation.",
  "Learn more about connecting SILO to OpenID for access management.":
    "Learn more about connecting IBASE SILO to OpenID for access management.",
  "Learn about using Console to create and manage Buckets with SILO":
    "Learn about using Console to create and manage Buckets with IBASE SILO",
  "SILO supports creating object transition lifecycle management rules, where SILO can automatically move an object to a remote storage “tier”.":
    "IBASE SILO supports creating object transition lifecycle management rules, where IBASE SILO can automatically move an object to a remote storage “tier”.",
  "SILO supports the following Tier types:":
    "IBASE SILO supports the following Tier types:",
  "SILO or other S3-compatible storage":
    "IBASE SILO or other S3-compatible storage",
  "You require additional permissions in order to create a new Tier. Please ask your SILO administrator to grant you {permission} permission in order to create a Tier.":
    "You require additional permissions in order to create a new Tier. Please ask your IBASE SILO administrator to grant you {permission} permission in order to create a Tier.",
  "Tiers are used by the SILO Object Lifecycle Management which allows creating rules for time or date based automatic transition or expiry of objects. For object transition, SILO automatically moves the object to a configured remote storage tier.":
    "Tiers are used by the IBASE SILO Object Lifecycle Management which allows creating rules for time or date based automatic transition or expiry of objects. For object transition, IBASE SILO automatically moves the object to a configured remote storage tier.",
  "Connect independent SILO sites to replicate their data and identity configuration.":
    "Connect independent IBASE SILO sites to replicate their data and identity configuration.",
  "This feature allows multiple independent SILO sites (or clusters) that are using the same external IDentity Provider (IDP) to be configured as replicas. In this situation the set of replica sites are referred to as peer sites or just sites.":
    "This feature allows multiple independent IBASE SILO sites (or clusters) that are using the same external IDentity Provider (IDP) to be configured as replicas. In this situation the set of replica sites are referred to as peer sites or just sites.",
  "SILO supports keeping multiple {versions} of an object in a single bucket.":
    "IBASE SILO supports keeping multiple {versions} of an object in a single bucket.",
  "SILO requires versioning to support replication.":
    "IBASE SILO requires versioning to support replication.",
  "Setting a {quota} assigns a hard limit to a bucket beyond which SILO does not allow writes.":
    "Setting a {quota} assigns a hard limit to a bucket beyond which IBASE SILO does not allow writes.",
  "SILO supports setting both {bucketDefault} and per-object retention rules.":
    "IBASE SILO supports setting both {bucketDefault} and per-object retention rules.",
  "Groups provide a simplified method for managing shared permissions among users with common access patterns and workloads. Client’s cannot authenticate to a SILO deployment using a group as an identity.":
    "Groups provide a simplified method for managing shared permissions among users with common access patterns and workloads. Client’s cannot authenticate to an IBASE SILO deployment using a group as an identity.",
  "### IAM policies\n\nSILO uses Policy-Based Access Control (PBAC) to define the authorized actions and resources to which an authenticated user has access. Each policy describes one or more actions and conditions that outline the permissions of a user or group of users.\n\nSILO PBAC is built for compatibility with AWS IAM policy syntax, structure, and behavior. The SILO documentation makes a best-effort to cover IAM-specific behavior and functionality. Consider deferring to the IAM documentation for more complete documentation on AWS IAM-specific topics.":
    "### IAM policies\n\nIBASE SILO uses Policy-Based Access Control (PBAC) to define the authorized actions and resources to which an authenticated user has access. Each policy describes one or more actions and conditions that outline the permissions of a user or group of users.\n\nIBASE SILO PBAC is built for compatibility with AWS IAM policy syntax, structure, and behavior. The IBASE SILO documentation makes a best-effort to cover IAM-specific behavior and functionality. Consider deferring to the IAM documentation for more complete documentation on AWS IAM-specific topics.",
  "### Access keys\n\nSILO access keys are child identities of an authenticated SILO user, including externally managed identities. Each access key inherits its privileges based on the policies attached to it’s parent user or those groups in which the parent user has membership. Access Keys also support an optional inline policy which further restricts access to a subset of actions and resources available to the parent user.":
    "### Access keys\n\nIBASE SILO access keys are child identities of an authenticated IBASE SILO user, including externally managed identities. Each access key inherits its privileges based on the policies attached to it’s parent user or those groups in which the parent user has membership. Access Keys also support an optional inline policy which further restricts access to a subset of actions and resources available to the parent user.",
  "SILO policy documents use the same schema as AWS IAM Policy documents. See policy templates and allowed S3 Policy actions and condition keys in our docs.":
    "IBASE SILO policy documents use the same schema as AWS IAM Policy documents. See policy templates and allowed S3 Policy actions and condition keys in our docs.",
  "SILO supports using policy variables for automatically substituting context from the authenticated user and/or the operation into the user’s assigned policy or policies.":
    "IBASE SILO supports using policy variables for automatically substituting context from the authenticated user and/or the operation into the user’s assigned policy or policies.",
  "See actions supported in defining policies for SILO admin operations. These actions are only valid for SILO deployments and are not intended for use with other S3-compatible services.":
    "See actions supported in defining policies for IBASE SILO admin operations. These actions are only valid for IBASE SILO deployments and are not intended for use with other S3-compatible services.",
  "See which conditions SILO supports for use with defining policies for admin actions.":
    "See which conditions IBASE SILO supports for use with defining policies for admin actions.",
  "SILO policy documents support IAM conditional statements.":
    "IBASE SILO policy documents support IAM conditional statements.",
  "SILO policy documents support a subset of IAM S3 Action keys.":
    "IBASE SILO policy documents support a subset of IAM S3 Action keys.",
  "SILO bucket notifications allow administrators to send notifications to supported external services on certain object or bucket events.":
    "IBASE SILO bucket notifications allow administrators to send notifications to supported external services on certain object or bucket events.",
  "SILO {bucketNotifications} allow administrators to send notifications to supported external services on certain object or bucket events.":
    "IBASE SILO {bucketNotifications} allow administrators to send notifications to supported external services on certain object or bucket events.",
  "SILO {objectLocking} enforces Write-Once Read-Many (WORM) immutability to protect versioned objects from deletion.":
    "IBASE SILO {objectLocking} enforces Write-Once Read-Many (WORM) immutability to protect versioned objects from deletion.",
  "SILO {serverSideReplication} is an automatic bucket-level configuration that synchronizes objects between a source and destination bucket.":
    "IBASE SILO {serverSideReplication} is an automatic bucket-level configuration that synchronizes objects between a source and destination bucket.",
  "SILO derives its behavior and syntax from {s3Lifecycle} for compatibility in migrating workloads and lifecycle rules from S3 to SILO.":
    "IBASE SILO derives its behavior and syntax from {s3Lifecycle} for compatibility in migrating workloads and lifecycle rules from S3 to IBASE SILO.",
  "SILO does not enable existing object replication by default. Objects created before replication was configured or while replication is disabled are not synchronized to the target deployment unless replication of existing objects is enabled.":
    "IBASE SILO does not enable existing object replication by default. Objects created before replication was configured or while replication is disabled are not synchronized to the target deployment unless replication of existing objects is enabled.",
  "SILO Health Info": "IBASE SILO Health Info",
  "SILO Object Lifecycle Management allows creating rules for time or date based automatic transition or expiry of objects. For object transition, SILO automatically moves the object to a configured remote storage tier.":
    "IBASE SILO Object Lifecycle Management allows creating rules for time or date based automatic transition or expiry of objects. For object transition, IBASE SILO automatically moves the object to a configured remote storage tier.",
  "SILO supports automatically replicating existing objects in a bucket; this setting is enabled by default. Please note that objects created before replication was configured or while replication is disabled are not synchronized to the target deployment in case this setting is not enabled.":
    "IBASE SILO supports automatically replicating existing objects in a bucket; this setting is enabled by default. Please note that objects created before replication was configured or while replication is disabled are not synchronized to the target deployment in case this setting is not enabled.",
  "SILO supports enabling automatic {sseKms} and {sseS3} encryption of all objects written to a bucket using a specific External Key (EK) stored on the external KMS.":
    "IBASE SILO supports enabling automatic {sseKms} and {sseS3} encryption of all objects written to a bucket using a specific External Key (EK) stored on the external KMS.",
  "SILO supports enabling replication of existing objects in a bucket.":
    "IBASE SILO supports enabling replication of existing objects in a bucket.",
  "SILO supports replicating delete operations, where SILO synchronizes deleting specific object versions and new delete markers. Delete operation replication uses the same replication process as all other replication operations.":
    "IBASE SILO supports replicating delete operations, where IBASE SILO synchronizes deleting specific object versions and new delete markers. Delete operation replication uses the same replication process as all other replication operations.",
  "SILO supports server-side and client-side replication of objects between source and destination buckets.":
    "IBASE SILO supports server-side and client-side replication of objects between source and destination buckets.",
  "SILO uses buckets to organize objects. A bucket is similar to a folder or directory in a filesystem, where each bucket can hold an arbitrary number of objects.":
    "IBASE SILO uses buckets to organize objects. A bucket is similar to a folder or directory in a filesystem, where each bucket can hold an arbitrary number of objects.",
  "For each write operation to the bucket, SILO checks all configured replication rules for the bucket and applies the matching rule with highest configured priority.":
    "For each write operation to the bucket, IBASE SILO checks all configured replication rules for the bucket and applies the matching rule with highest configured priority.",
  'For each write operation to this "source" bucket, SILO checks all configured replication rules and applies the matching rule with highest configured priority.':
    'For each write operation to this "source" bucket, IBASE SILO checks all configured replication rules and applies the matching rule with highest configured priority.',
  "You require additional permissions in order to {name}. Please ask your SILO administrator to grant you {scopes} permission in order to {name}.":
    "You require additional permissions in order to {name}. Please ask your IBASE SILO administrator to grant you {scopes} permission in order to {name}.",
  "You require additional permissions in order to {name}. Please ask your SILO administrator to grant you {scopes} permissions in order to {name}.":
    "You require additional permissions in order to {name}. Please ask your IBASE SILO administrator to grant you {scopes} permissions in order to {name}.",
  "### Users\n\nA SILO user consists of a unique access key (username) and corresponding secret key (password). Clients must authenticate their identity by specifying both a valid access key (username) and the corresponding secret key (password) of an existing SILO user.\n\nGroups provide a simplified method for managing shared permissions among users with common access patterns and workloads.\n\nUsers inherit access permissions to data and resources through the groups they belong to.\n\nSILO uses Policy-Based Access Control (PBAC) to define the authorized actions and resources to which an authenticated user has access. Each policy describes one or more actions and conditions that outline the permissions of a user or group of users.\n\nEach user can access only those resources and operations which are explicitly granted by the built-in role. SILO denies access to any other resource or action by default.":
    "### Users\n\nAn IBASE SILO user consists of a unique access key (username) and corresponding secret key (password). Clients must authenticate their identity by specifying both a valid access key (username) and the corresponding secret key (password) of an existing IBASE SILO user.\n\nGroups provide a simplified method for managing shared permissions among users with common access patterns and workloads.\n\nUsers inherit access permissions to data and resources through the groups they belong to.\n\nIBASE SILO uses Policy-Based Access Control (PBAC) to define the authorized actions and resources to which an authenticated user has access. Each policy describes one or more actions and conditions that outline the permissions of a user or group of users.\n\nEach user can access only those resources and operations which are explicitly granted by the built-in role. IBASE SILO denies access to any other resource or action by default.",
  "### Event destinations\n\nSILO bucket notifications allow administrators to send notifications to supported external services on certain object or bucket events. SILO supports bucket and object-level S3 events similar to the Amazon S3 Event Notifications.":
    "### Event destinations\n\nIBASE SILO bucket notifications allow administrators to send notifications to supported external services on certain object or bucket events. IBASE SILO supports bucket and object-level S3 events similar to the Amazon S3 Event Notifications.",
  "SILO versioning protects from unintended overwrites and deletions while providing support for “undoing” a write operation.":
    "IBASE SILO versioning protects from unintended overwrites and deletions while providing support for “undoing” a write operation.",
  "These configuration settings define runtime  behavior of the SILO server process,  comparable to the mc admin config command":
    "These configuration settings define runtime  behavior of the IBASE SILO server process,  comparable to the mc admin config command",
  "SILO queues failed replication operations and retries those operations until replication succeeds.":
    "IBASE SILO queues failed replication operations and retries those operations until replication succeeds.",
  "SILO uses a replication queuing system with multiple concurrent replication workers operating on that queue.":
    "IBASE SILO uses a replication queuing system with multiple concurrent replication workers operating on that queue.",
  "These configuration settings define runtime behavior of the SILO server process,  comparable to the mc admin config command":
    "These configuration settings define runtime behavior of the IBASE SILO server process,  comparable to the mc admin config command",
  "SILO erasure coding is a data redundancy and  availability feature that allows SILO deployments to  automatically reconstruct objects on-the-fly despite  the loss of multiple drives or nodes in the cluster.":
    "IBASE SILO erasure coding is a data redundancy and  availability feature that allows IBASE SILO deployments to  automatically reconstruct objects on-the-fly despite  the loss of multiple drives or nodes in the cluster.",
  "Depending on the deployment topology and  selected erasure code parity, SILO can tolerate loss  of up to half the drives or nodes in the deployment  while maintaining read access to objects.":
    "Depending on the deployment topology and  selected erasure code parity, IBASE SILO can tolerate loss  of up to half the drives or nodes in the deployment  while maintaining read access to objects.",
  "SILO can make the loss of an entire site, while  significant, a relatively minor incident. Site recovery depends on the replication option you use for the site.":
    "IBASE SILO can make the loss of an entire site, while  significant, a relatively minor incident. Site recovery depends on the replication option you use for the site.",
  "If a SILO node suffers complete hardware failure, the node begins healing operations once it rejoins the  deployment.":
    "If an IBASE SILO node suffers complete hardware failure, the node begins healing operations once it rejoins the  deployment.",
  "What is SILO Healing?": "What is IBASE SILO Healing?",
  "Healing is SILO’s ability to restore data after some event causes data loss. Data loss can come from bit rot, drive loss, or node loss.":
    "Healing is IBASE SILO’s ability to restore data after some event causes data loss. Data loss can come from bit rot, drive loss, or node loss.",
  "Understand SILO Healing Using mc": "Understand IBASE SILO Healing Using mc",
  "Bit rot is data corruption that occurs without the user’s knowledge. SILO combats bit rot with hashing and erasure coding.":
    "Bit rot is data corruption that occurs without the user’s knowledge. IBASE SILO combats bit rot with hashing and erasure coding.",
  "These configuration settings define runtime behavior of the SILO server process, comparable to the mc admin config command":
    "These configuration settings define runtime behavior of the IBASE SILO server process, comparable to the mc admin config command",
  "One of several low-priority processes SILO runs to check lifecycle management rules, bucket or site replication status, as well as object bit rot and healing":
    "One of several low-priority processes IBASE SILO runs to check lifecycle management rules, bucket or site replication status, as well as object bit rot and healing",
  "SILO uses a scanner process to check objects against all configured lifecycle management rules. High IO workloads or limited system resources may delay application of lifecycle management rules":
    "IBASE SILO uses a scanner process to check objects against all configured lifecycle management rules. High IO workloads or limited system resources may delay application of lifecycle management rules",
  "The top-level configuration key for defining an  HTTP webhook target for publishing SILO logs.":
    "The top-level configuration key for defining an  HTTP webhook target for publishing IBASE SILO logs.",
  "You can configure a new HTTP webhook endpoint  to which SILO publishes SILO server logs using  either environment variables or by setting  runtime configuration settings.":
    "You can configure a new HTTP webhook endpoint  to which IBASE SILO publishes IBASE SILO server logs using  either environment variables or by setting  runtime configuration settings.",
  "SILO supports publishing server logs  and audit logs to an HTTP webhook.":
    "IBASE SILO supports publishing server logs  and audit logs to an HTTP webhook.",
  "You can configure a new HTTP webhook endpoint  to which SILO publishes audit logs using either  environment variables or by setting runtime  configuration settings":
    "You can configure a new HTTP webhook endpoint  to which IBASE SILO publishes audit logs using either  environment variables or by setting runtime  configuration settings",
  "Audit logs are granular descriptions of each operation  on the SILO deployment supporting security  standards and regulations which require  detailed tracking of operations.":
    "Audit logs are granular descriptions of each operation  on the IBASE SILO deployment supporting security  standards and regulations which require  detailed tracking of operations.",
  "SILO supports publishing bucket notification events to a Kafka service endpoint.":
    "IBASE SILO supports publishing bucket notification events to a Kafka service endpoint.",
  "Learn which notification targets are supported by SILO.":
    "Learn which notification targets are supported by IBASE SILO.",
  "Site replication configures multiple independent SILO deployments as a cluster of replicas called peer sites.":
    "Site replication configures multiple independent IBASE SILO deployments as a cluster of replicas called peer sites.",
  "Learn how to set up site replication using Console and the SILO client (mc)":
    "Learn how to set up site replication using Console and the IBASE SILO client (mc)",
  "Transition from SILO to Azure": "Transition from IBASE SILO to Azure",
  "See the procedure to create a new object lifecycle management rule that transition objects from a SILO bucket to a remote storage tier on the Azure storage backend.":
    "See the procedure to create a new object lifecycle management rule that transition objects from an IBASE SILO bucket to a remote storage tier on the Azure storage backend.",
  "Transition from SILO to GCS": "Transition from IBASE SILO to GCS",
  "See the procedure to create a new object lifecycle management rule that transitions objects from a SILO bucket to a remote storage tier on the Google Cloud Storage backend.":
    "See the procedure to create a new object lifecycle management rule that transitions objects from an IBASE SILO bucket to a remote storage tier on the Google Cloud Storage backend.",
  "Transition from SILO to S3": "Transition from IBASE SILO to S3",
  "See the procedure to create a new object lifecycle management rule that transitions objects from a SILO bucket to a remote storage tier on the Amazon Web Services S3 storage backend or an S3-compatible service.":
    "See the procedure to create a new object lifecycle management rule that transitions objects from an IBASE SILO bucket to a remote storage tier on the Amazon Web Services S3 storage backend or an S3-compatible service.",
  "Transition to Remote SILO Deployment": "Transition to Remote IBASE SILO Deployment",
  "See the procedure to create a new object lifecycle management rule that transitions objects from a bucket on a primary SILO deployment to a bucket on a remote SILO deployment. ":
    "See the procedure to create a new object lifecycle management rule that transitions objects from a bucket on a primary IBASE SILO deployment to a bucket on a remote IBASE SILO deployment. ",
  "Use SILO Object Lifecycle Management to create rules for time or date based automatic transition or expiry of objects.":
    "Use IBASE SILO Object Lifecycle Management to create rules for time or date based automatic transition or expiry of objects.",
  "See the procedure to create a new object lifecycle management rule that transitions objects from a SILO bucket to a remote storage tier on the Azure storage backend.":
    "See the procedure to create a new object lifecycle management rule that transitions objects from an IBASE SILO bucket to a remote storage tier on the Azure storage backend.",
  "The SILO Console provides a point-in-time metrics dashboard by default, and also supports displaying time-series and historical data by querying a Prometheus service configured to scrape data from the SILO deployment.":
    "The IBASE SILO Console provides a point-in-time metrics dashboard by default, and also supports displaying time-series and historical data by querying a Prometheus service configured to scrape data from the IBASE SILO deployment.",
  "Learn about the different Prometheus metrics published by SILO server":
    "Learn about the different Prometheus metrics published by IBASE SILO server",
  "For historical metrics and analytics, SILO publishes cluster and node metrics using the Prometheus Data Model.":
    "For historical metrics and analytics, IBASE SILO publishes cluster and node metrics using the Prometheus Data Model.",
  "SILO Erasure Coding is a data redundancy and availability feature that allows SILO deployments to automatically reconstruct objects on-the-fly despite the loss of multiple drives or nodes in the cluster.":
    "IBASE SILO Erasure Coding is a data redundancy and availability feature that allows IBASE SILO deployments to automatically reconstruct objects on-the-fly despite the loss of multiple drives or nodes in the cluster.",
  "Any SILO deployment in the site replication configuration can resynchronize damaged replica-eligible data from the peer with the most updated (“latest”) version of that data.":
    "Any IBASE SILO deployment in the site replication configuration can resynchronize damaged replica-eligible data from the peer with the most updated (“latest”) version of that data.",
  "SILO Automatically Heals Corrupt or Missing Data On-the-fly":
    "IBASE SILO Automatically Heals Corrupt or Missing Data On-the-fly",
  "The health section provides an interface for running a health diagnostic for the SILO Deployment. The report is generated on the deployment and downloaded directly to your browser.":
    "The health section provides an interface for running a health diagnostic for the IBASE SILO Deployment. The report is generated on the deployment and downloaded directly to your browser.",
  "SILO supports multiple external identity managers through OpenID Connect-Compatible Active Directory / LDAP":
    "IBASE SILO supports multiple external identity managers through OpenID Connect-Compatible Active Directory / LDAP",
  "Built-in SILO IDP": "Built-in IBASE SILO IDP",
  "SILO includes a built-in IDentity Provider (IDP) that provides core identity management functionality.":
    "IBASE SILO includes a built-in IDentity Provider (IDP) that provides core identity management functionality.",
  "For identities managed by the external AD/LDAP provider, SILO uses the user’s Distinguished Name and attempts to map it against an existing policy.":
    "For identities managed by the external AD/LDAP provider, IBASE SILO uses the user’s Distinguished Name and attempts to map it against an existing policy.",
  "You can configure SILO to use Keycloak as an external IDentity Provider (IDP) for authentication of users via the OpenID Connect (OIDC) protocol.":
    "You can configure IBASE SILO to use Keycloak as an external IDentity Provider (IDP) for authentication of users via the OpenID Connect (OIDC) protocol.",
  "SILO supports configuring a single Active Directory / LDAP Connect for external management of user identities.":
    "IBASE SILO supports configuring a single Active Directory / LDAP Connect for external management of user identities.",
  "You can configure an HTTP webhook endpoint to which SILO publishes audit logs using either environment variables or by setting runtime configuration settings.":
    "You can configure an HTTP webhook endpoint to which IBASE SILO publishes audit logs using either environment variables or by setting runtime configuration settings.",
  "SILO’s Object Lambda enables developers to programmatically transform objects on demand.":
    "IBASE SILO’s Object Lambda enables developers to programmatically transform objects on demand.",
  "Learn about Objects and how  SILO allows you to manage them":
    "Learn about Objects and how  IBASE SILO allows you to manage them",
  "The profile section provides an interface for running system profiling of the deployment. The results can provide insight into the SILO server process running on a given node.":
    "The profile section provides an interface for running system profiling of the deployment. The results can provide insight into the IBASE SILO server process running on a given node.",
  "SILO Object Locking (“Object Retention”) enforces Write-Once Read-Many (WORM) immutability to protect versioned objects from deletion.":
    "IBASE SILO Object Locking (“Object Retention”) enforces Write-Once Read-Many (WORM) immutability to protect versioned objects from deletion.",
  "SILO Server-Side Encryption (SSE) protects objects as part of write operations, allowing clients to take advantage of server processing power to secure objects at the storage layer (encryption-at-rest).":
    "IBASE SILO Server-Side Encryption (SSE) protects objects as part of write operations, allowing clients to take advantage of server processing power to secure objects at the storage layer (encryption-at-rest).",
  "SILO server-side bucket replication is an automatic bucket-level configuration that synchronizes objects between a source and destination bucket.":
    "IBASE SILO server-side bucket replication is an automatic bucket-level configuration that synchronizes objects between a source and destination bucket.",
  "Learn details of the SILO replication process.": "Learn details of the IBASE SILO replication process.",
  "Guidance on configuring one-way Bucket replication using SILO Console.":
    "Guidance on configuring one-way Bucket replication using IBASE SILO Console.",
  "Guidance on configuring two-way (active-active) Bucket replication using SILO Console.":
    "Guidance on configuring two-way (active-active) Bucket replication using IBASE SILO Console.",
};
