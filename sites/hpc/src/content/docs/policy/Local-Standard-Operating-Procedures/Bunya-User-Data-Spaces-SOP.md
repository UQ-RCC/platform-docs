---
title: Bunya User Data Spaces Management SOP
---

## Document Control

| Field | Value |
|---------|---------|
| Document Title | Bunya User Data Spaces Management SOP |
| Document Type | Standard Operating Procedure (SOP) |
| Document Owner | Research Computing Centre (RCC) |
| Applies To | Bunya Users, Data Space Owners, Accounting Group Owners, RCC Staff |
| Effective Date | November 2026 |
| Current Version | 1.0 |
| Review Frequency | As Required |
| Approval Authority | Research Computing Centre (RCC) |
| Classification | Operational Governance |

---

## 1. Purpose

### 1.1 Objective

This SOP defines the governance, allocation, use, management, retention, and retirement of Bunya user data spaces.

The SOP establishes responsibilities for users and administrators in relation to data storage, data protection, quota management, sharing arrangements, lifecycle management, and compliance with UQ research data management requirements.

#### Objectives

- Provide clear governance for all Bunya data spaces.
- Ensure appropriate use of storage resources.
- Protect research data from misuse and loss.
- Define user and RCC responsibilities.
- Support compliance with UQ Research Data Management requirements.
- Establish lifecycle management requirements for storage areas.
- Promote efficient use of HPC storage resources.

---

## 2. Scope

### 2.1 Applicability

This SOP applies to:

- All Bunya Users
- Accounting Group Owners
- Project Owners
- Shared Data Space Owners
- RCC Support Staff
- Approved Customer Users
- Researchers storing data on Bunya

### 2.2 Exclusions

This SOP does not:

- Replace UQ Research Data Management Policy.
- Replace UQ Information Security requirements.
- Govern research approvals or ethics approvals.
- Govern external storage systems not connected to Bunya.
- Replace user backup responsibilities.

---

## 3. Definitions

| Term | Definition |
|--------|--------|
| UQ | The University of Queensland |
| RCC | Research Computing Centre |
| Bunya | University of Queensland High Performance Computing Environment |
| User | Approved user of Bunya services |
| User Data Space | Managed storage location used for research activities |
| Data Space Owner | Individual accountable for governance of a shared data space |
| Sensitive Data | Information subject to additional security controls |
| Research Data | Data generated, collected, processed, or analysed for research purposes |
| Home Directory | User storage located in /home/USER |
| Scratch User Space | User storage located in /scratch/user/USER |
| Scratch Group Space | Shared group storage located in /scratch/project |
| Q Storage | UQ Research Data Manager storage record |
| Open Data Space | Storage intended for openly accessible datasets |
| Licensed Data Space | Storage intended for licensed or restricted research datasets |

#### Additional Definitions

**Quota**

The maximum storage capacity and file count allocated to a user or group.

**Data Retention**

The process of maintaining data for an approved period before deletion or archival.

**Group Space**

A shared storage area allocated to multiple researchers belonging to the same research group.

---

## 4. Principles

### 4.1 Data Ownership

Researchers remain responsible for the data they generate, store, and process on Bunya.

### 4.2 Appropriate Storage

Data must be stored in the most appropriate storage location based on usage patterns, sensitivity, and collaboration requirements.

### 4.3 User Responsibility

Users are responsible for managing quotas, backups, retention requirements, and access permissions.

### 4.4 Resource Stewardship

Storage resources are finite and must be managed efficiently to support the broader research community.

---

## 5. Roles and Responsibilities

### 5.1 Bunya Users

Users are responsible for:

- Managing storage allocations.
- Maintaining quota compliance.
- Backing up important data.
- Storing data in appropriate locations.
- Ensuring data security requirements are met.
- Removing unnecessary files.
- Maintaining awareness of storage retention requirements.

---

### 5.2 Data Space Owners

Data Space Owners are responsible for:

- Managing shared group storage.
- Authorising access.
- Reviewing membership.
- Ensuring appropriate use of data spaces.
- Maintaining compliance with institutional requirements.
- Coordinating data retention and archival activities.

---

### 5.3 RCC Responsibilities

RCC is responsible for:

- Governance oversight.
- Storage provisioning.
- Quota administration.
- User support.
- Monitoring and compliance activities.
- Operational management.
- Infrastructure maintenance.

---

## 6. Policy Requirements

### 6.1 General Requirements

Requirements include:

- Data must be stored only in approved storage locations.
- Storage must be used for legitimate research activities.
- Users must remain within assigned quota limits.
- Users are responsible for data backup unless explicit backup services are provided.
- Sensitive data must only be stored in approved locations.
- Access permissions must comply with approved governance arrangements.

---

### 6.2 Storage Space Categories

#### Home Directory (/home/USER)

The home directory is intended for:

- User configuration files.
- Scripts.
- Source code.
- Software installations.
- Conda environments.
- R and Python environments.

The home directory:

- Has fixed quota limits.
- Is not backed up.
- Cannot be recovered after deletion.
- Must not be shared.
- Is not suitable for research datasets.
- Is not suitable for identifiable or sensitive data.

#### Scratch User Space (/scratch/user/USER)

The scratch user directory is intended for:

- Job input data.
- Temporary processing data.
- Job output data.
- Computational workflows.

The scratch user directory:

- Is not backed up.
- Cannot be recovered after deletion.
- Allows quota increase requests.
- Automatically removes files not accessed for extended periods.
- Must not be used as long-term storage.

#### Scratch Group Space

Group storage is intended for:

- Shared research data.
- Collaborative workflows.
- Team access requirements.
- Staging of computational datasets that cannot be housed in provided dataset spaces.

Access must be governed through approved ownership arrangements.

#### UQ Research Data Manager Storage Record (Q Storage Record)

Long-term preservation of research data should use approved institutional research data management services where appropriate.

---

## 7. Procedures

### 7.1 Storage Allocation Process

#### Step 1 – Identify Storage Requirement

The user determines:

- Data volume.
- Access requirements.
- Collaboration requirements.
- Sensitivity classification.
- Retention requirements.

#### Step 2 – Select Appropriate Data Space

Select from:

- Home Directory
- Scratch User Space
- Scratch Group Space
- Q Storage Record
- Approved Open Data Space
- Approved Licensed Data Space

#### Step 3 – Request Additional Resources

Where required:

- Submit storage request.
- Provide justification.
- Provide estimated requirements.
- Obtain approvals where necessary.

#### Step 4 – Provisioning

RCC reviews and provisions approved storage resources.

---

### 7.2 Shared Group Space Approval

#### Required Information

- Group name
- Group owner
- Number of users
- Storage estimate
- Research purpose
- Data classification

#### Assessment Criteria

- Legitimate research purpose
- Resource availability
- Governance suitability
- Compliance requirements
- Sustainability considerations

---

### 7.3 Ongoing Management

Users must:

- Review storage use regularly.
- Remove obsolete files.
- Archive completed work.
- Monitor quota usage.
- Maintain security controls.

Users may monitor storage utilisation using:

```bash
rquota
```

which provides quota and usage information for allocated storage resources.

---

## 8. Access Management

### 8.1 Access Principles

Access must be:

- Authorised
- Appropriate
- Necessary
- Controlled
- Auditable

---

### 8.2 Access Requests

Access to shared group spaces must be approved by the relevant Owner or delegated Administrator.

Access requests must include:

- User identity
- Project affiliation
- Business or research justification
- Required duration

---

### 8.3 Access Reviews

Owners should review shared access:

- At least annually.
- When group membership changes.
- Following organisational changes.

---

### 8.4 Access Removal

Access must be removed when:

- Research involvement ends.
- Employment ends.
- Student enrolment ceases.
- Group membership ceases.
- Security risks are identified.

---

## 9. Operational Requirements

### 9.1 User Obligations

Users must:

- Comply with quota limits.
- Store data only in appropriate locations.
- Perform backups where required.
- Protect research data.
- Remove obsolete data.
- Follow UQ policies and RCC conditions of access.

---

### 9.2 Owner Obligations

Owners must:

- Govern shared spaces.
- Review memberships.
- Approve access requests.
- Ensure appropriate data handling.
- Manage project lifecycle activities.

---

### 9.3 Administrative Controls

RCC may implement:

- Quotas
- Retention controls
- Space monitoring
- File count limits
- Usage reporting
- Access controls
- Automated cleanup activities

---

## 10. Monitoring and Audit

### 10.1 Monitoring

RCC may monitor:

- Storage utilisation
- Quota compliance
- File counts
- Access activity
- Resource consumption

---

### 10.2 Audit

Audit activities may include:

- Membership reviews
- Ownership verification
- Quota assessments
- Data management reviews
- Compliance verification

---

## 11. Incident Management

### 11.1 Reporting

Users must report:

- Data loss incidents
- Security breaches
- Unauthorised access
- Storage misuse
- Compliance concerns

---

### 11.2 Investigation

RCC may investigate:

- Security incidents
- Policy violations
- Storage abuse
- Unauthorised access
- Operational concerns

---

## 12. Lifecycle Management

### 12.1 Ongoing Review

Storage spaces should be reviewed regularly to ensure:

- Continued need
- Appropriate ownership
- Compliance
- Efficient utilisation

---

### 12.2 Changes

Changes requiring review include:

- Ownership change
- Significant growth
- Research program changes
- Organisational restructuring

---

### 12.3 Decommissioning

Storage spaces may be retired when:

- Users no longer require access.
- Accounts become inactive.
- RCC determines the storage is no longer required.

Users are responsible for relocating or archiving required data before retirement.

---

## 13. Compliance

All users and stakeholders must comply with:

- This SOP
- Bunya Conditions of Access
- RCC Operational Procedures
- UQ Research Data Management Policy
- UQ Research Data Management Procedure
- UQ Information Security Policies
- Applicable legal and ethical requirements

#### Non-Compliance

Failure to comply may result in:

- Corrective action
- Storage restrictions
- Quota reductions
- Access suspension
- Storage decommissioning
- Administrative action

---

## 14. Related Documents

- Bunya Conditions of Access
- Responsible User Conduct SOP
- Bunya Accounting Group Management SOP
- UQ Research Data Management Policy
- UQ Research Data Management Procedure
- RCC User Guides
- RCC Operational Procedures

---

## 15. Revision History

| Version | Date | Description | Authorising Body |
|-----------|-----------|-----------|-----------|
| 1.0 | November 2026 | Initial Issue | RCC |

---

## 16. RACI Definitions

| Code | Definition |
|------|------------|
| R | Responsible |
| A | Accountable |
| C | Consulted |
| I | Informed |
| N | No involvement |

---

## 17. RACI Matrix

| Activity / Decision | Data Space Owner | Administrator | User | RCC |
|---------------------|------------------|--------------|------|-----|
| Create Data Space | C | N | N | A/R |
| Approve Data Space | I | N | N | A/R |
| Grant Access | A | R | I | C |
| Remove Access | A | R | I | C |
| Review Membership | A/R | C | I | C |
| Monitor Quotas | C | C | R | A |
| Request Quota Changes | C | C | R | A |
| Audit Compliance | C | C | I | A/R |
| Decommission Space | C | I | I | A/R |
| Storage Governance | A/R | C | I | C |

---

## Appendix A – Storage Selection Guide

| Storage Location | Suitable Use |
|------------------|--------------|
| /home/USER | Software, scripts, environments |
| /scratch/user/USER | Temporary research data and job output |
| /scratch/project | Shared project data |
| Q Storage | Long-term retention and managed research data |
| Open Data | Public datasets |
| Licensed Data | Restricted research datasets |

---

## Appendix B – Data Space Lifecycle

1. Identify Requirement
2. Select Storage Type
3. Submit Request (if required)
4. RCC Assessment
5. Provision Storage
6. Active Use
7. Periodic Review
8. Archive or Migrate Data
9. Decommission Space

**End of Document**


